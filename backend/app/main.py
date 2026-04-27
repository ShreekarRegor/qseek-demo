from typing import Dict, List, Literal, Union

import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, depolarizing_error


app = FastAPI(title="QSeek Demo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    mode: Literal["earthquake", "drone"]
    data: List[float] = Field(..., min_length=1)


class EarthquakeAnalyzeResponse(BaseModel):
    ideal: Dict[str, float]
    noisy: Dict[str, float]
    risk_score: float


class EstimatedPosition(BaseModel):
    x: int
    y: int


class DroneAnalyzeResponse(BaseModel):
    ideal: Dict[str, float]
    noisy: Dict[str, float]
    anomaly_score: float
    estimated_position: EstimatedPosition


def generate_rssi_data(
    anomaly_mode: bool = False, num_access_points: int | None = None
) -> List[float]:
    """
    Generate simulated RSSI values for 3-5 access points in the -90 to -30 dBm range.
    If anomaly_mode is enabled, inject a sudden spike or drop on random access points.
    """
    rng = np.random.default_rng()

    if num_access_points is None:
        num_access_points = int(rng.integers(3, 6))
    elif not 3 <= num_access_points <= 5:
        raise ValueError("num_access_points must be between 3 and 5.")

    # Start with realistic RSSI baseline values and jitter.
    baseline = rng.uniform(-80.0, -40.0, size=num_access_points)
    jitter = rng.normal(0.0, 4.0, size=num_access_points)
    rssi = baseline + jitter

    if anomaly_mode:
        anomaly_count = int(rng.integers(1, min(3, num_access_points) + 1))
        anomaly_indices = rng.choice(
            num_access_points, size=anomaly_count, replace=False
        )
        for idx in anomaly_indices:
            if rng.random() < 0.5:
                # Sudden spike (artificially stronger signal)
                rssi[idx] += float(rng.uniform(12.0, 25.0))
            else:
                # Sudden drop (artificially weaker signal)
                rssi[idx] -= float(rng.uniform(12.0, 25.0))

    rssi = np.clip(rssi, -90.0, -30.0)
    return np.round(rssi, 2).tolist()


def generate_seismic_data(mode: Literal["normal", "tremor"]) -> List[float]:
    """
    Generate seismic-like values.
    - normal: 5-10 smoothly varying values in [0.1, 1.5]
    - tremor: 5-10 irregular values with spikes in [2.5, 6.0]
    """
    rng = np.random.default_rng()
    sample_count = int(rng.integers(5, 11))

    if mode == "normal":
        start = float(rng.uniform(0.2, 1.2))
        values = [start]
        for _ in range(1, sample_count):
            step = float(rng.normal(0.0, 0.12))
            next_value = values[-1] + step
            values.append(float(np.clip(next_value, 0.1, 1.5)))
        return np.round(values, 3).tolist()

    if mode == "tremor":
        baseline = rng.uniform(0.1, 1.0, size=sample_count)
        values = baseline.copy()
        spike_count = int(rng.integers(2, max(3, sample_count // 2 + 1)))
        spike_indices = rng.choice(sample_count, size=spike_count, replace=False)
        for idx in spike_indices:
            values[idx] = float(rng.uniform(2.5, 6.0))
        return np.round(values, 3).tolist()

    raise ValueError("mode must be either 'normal' or 'tremor'.")


def _normalize_data_to_angles(values: np.ndarray) -> np.ndarray:
    min_val = float(np.min(values))
    max_val = float(np.max(values))
    if np.isclose(min_val, max_val):
        scaled = np.full_like(values, 0.5, dtype=float)
    else:
        scaled = (values - min_val) / (max_val - min_val)
    return scaled * np.pi


def _build_circuit(angles: np.ndarray) -> QuantumCircuit:
    qubit_count = max(2, len(angles))
    circuit = QuantumCircuit(qubit_count)

    for index, angle in enumerate(angles):
        circuit.rx(float(angle), index)
        circuit.rz(float(angle), index)

    for index in range(qubit_count):
        circuit.h(index)

    circuit.cx(0, 1)
    return circuit


def _probabilities_to_dict(probabilities: np.ndarray) -> Dict[str, float]:
    num_qubits = int(np.log2(len(probabilities)))
    return {
        format(index, f"0{num_qubits}b"): round(float(value), 6)
        for index, value in enumerate(probabilities)
    }


def _run_ideal_probabilities(circuit: QuantumCircuit) -> np.ndarray:
    statevector = Statevector.from_instruction(circuit)
    probabilities = statevector.probabilities()
    return probabilities / np.sum(probabilities)


def _run_noisy_probabilities(circuit: QuantumCircuit) -> np.ndarray:
    shots = 4096
    noise_model = NoiseModel()
    one_qubit_error = depolarizing_error(0.01, 1)
    two_qubit_error = depolarizing_error(0.02, 2)
    noise_model.add_all_qubit_quantum_error(one_qubit_error, ["rx", "rz", "h"])
    noise_model.add_all_qubit_quantum_error(two_qubit_error, ["cx"])

    measured = circuit.copy()
    measured.measure_all()

    simulator = AerSimulator(noise_model=noise_model)
    result = simulator.run(measured, shots=shots).result()
    counts = result.get_counts()

    probabilities = np.zeros(2 ** measured.num_qubits, dtype=float)
    for bitstring, count in counts.items():
        index = int(bitstring, 2)
        probabilities[index] = count / shots

    return probabilities


def _build_ideal_probabilities(values: np.ndarray) -> np.ndarray:
    angles = _normalize_data_to_angles(values)
    circuit = _build_circuit(angles)
    return _run_ideal_probabilities(circuit)


def _build_noisy_probabilities(values: np.ndarray) -> np.ndarray:
    angles = _normalize_data_to_angles(values)
    circuit = _build_circuit(angles)
    return _run_noisy_probabilities(circuit)


def _estimate_drone_position(data: np.ndarray) -> EstimatedPosition:
    coordinates = [
        {"x": 0, "y": 0},
        {"x": 10, "y": 5},
        {"x": 20, "y": 10},
        {"x": 30, "y": 15},
        {"x": 40, "y": 20},
    ]
    strongest_index = int(np.argmax(data))
    mapped_coordinate = coordinates[strongest_index % len(coordinates)]
    return EstimatedPosition(**mapped_coordinate)


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.post("/analyze", response_model=Union[EarthquakeAnalyzeResponse, DroneAnalyzeResponse])
def analyze(payload: AnalyzeRequest) -> Union[EarthquakeAnalyzeResponse, DroneAnalyzeResponse]:
    data = np.array(payload.data, dtype=float)
    if data.size == 0:
        raise HTTPException(status_code=400, detail="Input data list must not be empty.")

    ideal = _build_ideal_probabilities(data)
    noisy = _build_noisy_probabilities(data)
    score = float(np.sum(np.abs(ideal - noisy)))

    common_payload = {
        "ideal": _probabilities_to_dict(ideal),
        "noisy": _probabilities_to_dict(noisy),
    }

    if payload.mode == "earthquake":
        return EarthquakeAnalyzeResponse(
            **common_payload,
            risk_score=round(score, 6),
        )

    if payload.mode == "drone":
        return DroneAnalyzeResponse(
            **common_payload,
            anomaly_score=round(score, 6),
            estimated_position=_estimate_drone_position(data),
        )

    raise HTTPException(status_code=400, detail="Unsupported mode.")
