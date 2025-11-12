# RAG in Java - Spring Boot Backend

A Spring Boot application for Retrieval-Augmented Generation (RAG) that processes PDF documents and web URLs to answer questions.

## Features

- 📄 **PDF Processing**: Upload and extract text from PDF files
- 🔗 **URL Processing**: Extract content from web URLs
- 💬 **Question Answering**: Ask questions based on uploaded documents
- 🔍 **Document Retrieval**: Find relevant documents based on query keywords

## Tech Stack

- **Spring Boot 3.4.11**
- **Java 17**
- **Apache PDFBox** - PDF text extraction
- **JSoup** - Web scraping and HTML parsing
- **Ollama + Llama3** - Local LLM for answer generation

## API Endpoints

### Upload PDF
```
POST /api/upload
Content-Type: multipart/form-data
Body: file (PDF file)

Response: {
  "id": 1234567890,
  "message": "PDF uploaded successfully",
  "title": "document.pdf"
}
```

### Add URL
```
POST /api/add-url
Content-Type: application/json
Body: { "url": "https://example.com/article" }

Response: {
  "id": 1234567890,
  "message": "URL added successfully",
  "title": "https://example.com/article"
}
```

### Ask Question
```
GET /api/ask?query=your question here

Response: "Based on \"Document Title\", here's what I found:\n→ [answer]"
```

### Get Documents
```
GET /api/documents

Response: [
  {
    "title": "Document Title",
    "content": "First 100 characters..."
  }
]
```

## Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- **Ollama** installed locally (see [LLAMA3_SETUP.md](LLAMA3_SETUP.md) for details)
- **Llama3 model** pulled in Ollama: `ollama pull llama3`

### Running the Application

1. Navigate to the project directory:
```bash
cd rag-in-java
```

2. Build the project:
```bash
./mvnw clean install
```

3. Run the application:
```bash
./mvnw spring-boot:run
```

Or on Windows:
```bash
mvnw.cmd spring-boot:run
```

The application will start on `http://localhost:8080`

### Configuration

The application is configured in `src/main/resources/application.properties`:
- Server port: 8080
- Max file upload size: 10MB
- CORS enabled for `http://localhost:3000`

## Frontend Integration

This backend is designed to work with the React frontend. The frontend should be running on `http://localhost:3000` and will proxy API requests to this backend.

## How It Works

1. **Document Upload**: PDFs are processed using Apache PDFBox to extract text content
2. **URL Processing**: Web pages are fetched using JSoup and text content is extracted
3. **Document Storage**: Documents are stored in memory as a list
4. **Retrieval**: When a question is asked, the system finds the most relevant document by matching keywords
5. **RAG Prompt Building**: A prompt is constructed with the retrieved context and user question
6. **Llama3 Generation**: The prompt is sent to Ollama API, and Llama3 generates an intelligent answer based on the context

## Llama3 Integration

This application uses **Llama3** running locally via **Ollama** to generate answers. 

**Setup Required:**
1. Install Ollama from https://ollama.ai
2. Pull the Llama3 model: `ollama pull llama3`
3. Ensure Ollama is running (usually runs as a service)

For detailed setup instructions, see [LLAMA3_SETUP.md](LLAMA3_SETUP.md).

**Configuration:**
- Default Ollama URL: `http://localhost:11434`
- Default Model: `llama3`
- Configure in `application.properties` if using different settings

## Notes

- Documents are stored in memory and will be lost when the server restarts
- For production use, consider implementing persistent storage (database)
- The current retrieval method uses simple keyword matching
- For better results, consider implementing vector embeddings and semantic search

