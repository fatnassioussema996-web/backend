# Forex Backend API

Node.js/Express backend for forex trading application.

## Prerequisites

- Node.js 18+ 
- npm

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration

## Development

Run in development mode with hot reload:
```bash
npm run dev
```

Or with nodemon:
```bash
nodemon server.js
```

## Production

Start production server:
```bash
node server.js
```

## API Endpoints

- `GET /health` - Health check
- `GET /api/v1` - API info

## Project Structure

```
forex-be/
├── config/      # Configuration files
├── controllers/ # Route controllers
├── models/      # Data models
├── routes/      # Route definitions
├── utils/       # Utility functions
├── server.js    # Entry point
└── package.json # Dependencies
```

## License

ISC

