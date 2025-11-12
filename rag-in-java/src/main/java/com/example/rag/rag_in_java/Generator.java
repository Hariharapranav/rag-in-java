package com.example.rag.rag_in_java;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class Generator {

    @Autowired
    private LlamaService llamaService;

    public String generateAnswer(String query, Document context) {
        if (context == null) {
            return "Sorry, I couldn't find relevant information to answer your question.";
        }

        // Create a RAG prompt with context and query
        String prompt = buildRAGPrompt(query, context);
        
        try {
            // Call Llama3 to generate the answer
            String answer = llamaService.generateResponse(prompt);
            return answer;
        } catch (Exception e) {
            // Fallback to simple response if Llama3 fails
            return "Based on \"" + context.getTitle() + "\", here's what I found:\n" 
                    + "→ " + summarize(context.getContent()) 
                    + "\n\n(Note: Llama3 is not available. Showing basic summary.)";
        }
    }

    private String buildRAGPrompt(String query, Document context) {
        // Build a comprehensive RAG prompt
        StringBuilder prompt = new StringBuilder();
        prompt.append("You are a helpful assistant that answers questions based on the provided context.\n\n");
        prompt.append("Context from document \"").append(context.getTitle()).append("\":\n");
        prompt.append(context.getContent()).append("\n\n");
        prompt.append("Question: ").append(query).append("\n\n");
        prompt.append("Please provide a clear and accurate answer based on the context above. ");
        prompt.append("If the context doesn't contain enough information to answer the question, ");
        prompt.append("please say so. Answer in a helpful and concise manner.");
        
        return prompt.toString();
    }

    private String summarize(String content) {
        if (content.length() > 500) {
            return content.substring(0, 500) + "...";
        }
        return content;
    }
}
