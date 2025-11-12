# RAG Chat Frontend

A modern React + TypeScript + Tailwind CSS frontend for the RAG (Retrieval-Augmented Generation) application.

## Features

- 📄 **PDF Upload**: Upload PDF documents to be processed
- 🔗 **URL Input**: Add web URLs to extract content from
- 💬 **Chat Interface**: Ask questions about your uploaded documents
- 🎨 **Beautiful UI**: Modern design with Tailwind CSS and smooth animations

## Tech Stack

- **React 19** with TypeScript (TSX)
- **Vite 7** for fast development and building
- **Tailwind CSS** for styling
- Modern, responsive design

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Backend Integration

The frontend expects the backend to be running on `http://localhost:8080` with the following endpoints:

- `GET /api/ask?query=<question>` - Ask a question (already implemented)
- `POST /api/upload` - Upload a PDF file (to be implemented)
- `POST /api/add-url` - Add a URL (to be implemented)

The Vite dev server is configured to proxy `/api` requests to the backend.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── DocumentUpload.tsx    # PDF upload & URL input
│   │   └── ChatInterface.tsx      # Chat UI
│   ├── services/
│   │   └── api.ts                 # Backend API calls
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Tailwind directives
├── tailwind.config.js             # Tailwind configuration
├── tsconfig.json                   # TypeScript configuration
└── vite.config.js                 # Vite configuration

```
