# Protoblade Frontend (MVP starter)

Minimal React + Vite starter that integrates with the FastAPI backend design flow:

- `POST /designs` to create a design
- Persist `designId`, `editKey`, `viewKey`, `expiresAt` in `localStorage` as `turbo.currentDesign`
- `GET /designs/{design_id}?key=...` to reload a saved design
- Clear local state when backend returns `410 Gone` (expired)

## Quick start

1. Install dependencies:
   - `npm install`
2. Copy env:
   - `cp .env.example .env`
3. Start frontend:
   - `npm run dev`

Make sure backend is reachable at `VITE_API_BASE_URL` (default `http://localhost:8000`).

## Run with Docker

Build the image:

- `docker build -t protoblade-frontend --build-arg VITE_API_BASE_URL=http://localhost:8000 .`

Run the container:

- `docker run --rm -p 8080:80 protoblade-frontend`

Open [http://localhost:8080](http://localhost:8080).
