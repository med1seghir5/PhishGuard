# Neural Phishing Engine

A modern email threat detection web application that uses AI to analyze suspicious emails and classify them as spam or phishing. The project includes a React + Vite frontend and an Express + TypeScript backend that routes email content through a GROQ/AI model for classification.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Frontend](#frontend)
- [Backend](#backend)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Environment Variables](#environment-variables)
- [Development](#development)
- [Future Improvements](#future-improvements)
- [License](#license)

## Overview

Neural Phishing Engine is designed to help developers and security teams analyze emails for phishing, spam, and suspicious content. Users can upload an email file or paste raw email text, then receive a fast AI-driven classification report with a confidence score, French explanation, and detected risk flags.

## Features

- Landing page with hero showcase and quick access links
- Email analysis page with file upload and raw text support
- Real-time risk summary and classification results
- API documentation page describing the `/analyse` endpoint
- Responsive Tailwind UI with dark cyber-themed design
- AI model integration using GROQ chat completions
- Express backend with CORS configured for local frontend usage

## Architecture

The application is split into two main parts:

1. **Frontend** (`frontend/`)
   - Built with React, Vite, React Router, and Tailwind CSS
   - Contains landing, analysis, and API docs pages
   - Calls backend API to analyze emails

2. **Backend** (`api/`)
   - Built with Express and TypeScript
   - Accepts email uploads via `multipart/form-data`
   - Uses `multer` to process file uploads in memory
   - Sends email content to the GROQ AI endpoint for classification

## Frontend

### Key components

- `Navbar.jsx` - Site navigation for home, analysis, and docs pages
- `HeroSection.jsx` - Main landing section with CTA buttons
- `analysePage.jsx` - Email threat analysis UI with form and results
- `APIdoc.jsx` - Static API documentation page
- `loadingPage.jsx` - Landing page wrapper containing hero and sections

### Routes

- `/` - Landing page
- `/analysePage` - Email analysis page
- `/APIdoc` - API documentation

## Backend

### Main files

- `server.ts` - Express server setup and route registration
- `routes/emailRoute.ts` - Defines POST `/analyse`
- `controllers/emailController.ts` - Handles file upload and response
- `services/analyseEmail.ts` - Builds prompt and sends request to GROQ AI
- `configs/groq.ts` - GROQ client initialization
- `configs/multer.ts` - Multer configuration for in-memory uploads

### Request flow

1. Frontend sends email file or email text to `http://localhost:3000/analyse`
2. Backend accepts upload via `multer`
3. Backend reads uploaded email content as UTF-8 text
4. Backend sends the email text to the GROQ chat completion API
5. Backend returns a JSON payload containing:
   - `classification` (`spam` or `normal`)
   - `confidence` (0-100)
   - `reason` (French explanation)
   - `red_flags` (array of detected risk indicators)
   - `isSpam` (boolean)

## Getting Started

### Prerequisites

- Node.js 20+ or compatible version
- npm
- GROQ API key

### Setup

1. Clone the repository

```bash
git clone <repository-url>
cd api_complet
```

2. Install dependencies for both frontend and backend

```bash
cd api
npm install
cd ../frontend
npm install
```

3. Create a backend `.env` file

```env
PORT=3000
GROQ_API_KEY=your_groq_api_key_here
```

4. Start backend and frontend

```bash
# In api/
npm run dev

# In frontend/
npm run dev
```

## Usage

- Open the frontend in your browser at `http://localhost:5173`
- Use the navbar to navigate to the `Analyze` page
- Upload an email file (`.eml` or `.txt`) or paste raw email text
- Click **Analyze email** to submit
- Review the classification, confidence score, French reason, and any red flags

## API Reference

### POST `/analyse`

- **URL**: `http://localhost:3000/analyse`
- **Method**: `POST`
- **Content-Type**: `multipart/form-data`

#### Form fields

- `emailFile` - Email file upload (required)
- `email` - Optional raw email text

#### Sample response

```json
{
  "message": "email analysed successfully",
  "result": {
    "classification": "spam",
    "confidence": 82,
    "reason": "L9email contient des liens suspects et un ton urgent",
    "red_flags": ["Suspicious URL", "Urgency language"]
  },
  "isSpam": true
}
```

## Environment Variables

- `PORT` - Backend server port (default: `3000`)
- `GROQ_API_KEY` - API key for GROQ model access

## Development

- Run frontend with `npm run dev` inside `frontend/`
- Run backend with `npm run dev` inside `api/`
- Build frontend for production with `npm run build`
- Backend uses TypeScript and `tsx` for execution

## Future Improvements

- Add raw email text support in backend when no file is uploaded
- Add authentication for API usage
- Add better parsing and syntactic email analysis
- Improve responsiveness and add more landing page sections
- Add logging and observability for backend requests

## License

This project is currently unlicensed. Add a license file if needed.
