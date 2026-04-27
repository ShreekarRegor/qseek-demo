# qseek-demo

Full-stack demo for RSSI anomaly analysis with a React frontend and FastAPI backend.

## Project Structure

- `frontend/` - Vite + React + Tailwind CSS + Chart.js UI
- `backend/` - FastAPI API with Qiskit-based analysis logic

## Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend expects backend on `http://127.0.0.1:8000`.
