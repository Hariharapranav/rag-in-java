# Llama3 Integration Setup Guide

This guide will help you set up Llama3 locally using Ollama and integrate it with the RAG application.

## Prerequisites

1. **Install Ollama**
   - Download from: https://ollama.ai
   - Install for your operating system (Windows/Mac/Linux)

2. **Pull Llama3 Model**
   ```bash
   ollama pull llama3
   ```
   
   Or for a smaller/faster version:
   ```bash
   ollama pull llama3:8b
   ```

## Configuration

The application is configured to connect to Ollama by default at:
- **URL**: `http://localhost:11434` (default Ollama port)
- **Model**: `llama3`

You can customize these settings in `src/main/resources/application.properties`:

```properties
# Ollama/Llama3 Configuration
ollama.url=http://localhost:11434
ollama.model=llama3
```

If you're using a different model name, update the `ollama.model` property:
```properties
ollama.model=llama3:8b
```

## Running Ollama

1. **Start Ollama Service**
   - On Windows: Ollama should run as a service automatically
   - On Mac/Linux: Run `ollama serve` in terminal

2. **Verify Ollama is Running**
   ```bash
   curl http://localhost:11434/api/tags
   ```
   
   Or test with a simple request:
   ```bash
   curl http://localhost:11434/api/generate -d '{
     "model": "llama3",
     "prompt": "Hello, how are you?",
     "stream": false
   }'
   ```

## How It Works

1. **Document Upload/URL**: Documents are processed and stored in memory
2. **Question Asked**: The system retrieves the most relevant document
3. **RAG Prompt**: A prompt is built with:
   - The retrieved document context
   - The user's question
   - Instructions for Llama3
4. **Llama3 Generation**: The prompt is sent to Ollama API
5. **Response**: Llama3 generates an answer based on the context

## Testing the Integration

1. Start the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```

2. Upload a PDF or add a URL through the frontend

3. Ask a question - Llama3 will generate the answer

## Troubleshooting

### Ollama Connection Error
- **Error**: "Failed to get response from Ollama"
- **Solution**: 
  - Ensure Ollama is running: `ollama serve`
  - Check if the model is installed: `ollama list`
  - Verify the URL in `application.properties` matches your Ollama instance

### Model Not Found
- **Error**: "model not found"
- **Solution**: Pull the model: `ollama pull llama3`

### Slow Responses
- **Solution**: 
  - Use a smaller model: `ollama pull llama3:8b`
  - Reduce context size in the prompt
  - Consider using GPU acceleration if available

### Fallback Behavior
If Llama3 is unavailable, the system will fall back to a simple text summarization method.

## Alternative Models

You can use other models with Ollama:
- `llama3:8b` - Smaller, faster version
- `llama3:70b` - Larger, more capable version
- `mistral` - Alternative model
- `codellama` - For code-related questions

Just update the `ollama.model` property in `application.properties`.

