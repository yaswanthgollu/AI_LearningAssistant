# LearnFlow AI Frontend

This directory contains the React and Vite frontend for the AI Learning Assistant.

## Development

Install dependencies and start the development server:

```powershell
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` by default.

## API Configuration

Set the backend API URL in `.env.local`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Without this variable, the frontend uses `http://localhost:5000/api`.

## Build

```powershell
npm run build
npm run preview
```

The production build is generated in `dist`.

See the [project README](../README.md) for complete installation, environment, feature, and API documentation.
