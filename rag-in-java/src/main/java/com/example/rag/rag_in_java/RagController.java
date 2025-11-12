package com.example.rag.rag_in_java;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class RagController {

    private final Retriever retriever = new Retriever();
    
    @Autowired
    private Generator generator;
    
    @Autowired
    private PdfService pdfService;
    
    @Autowired
    private UrlService urlService;

    // Dynamic list to store uploaded documents
    private final List<Document> docs = new ArrayList<>();

    @PostMapping("/upload")
    public ResponseEntity<Map<String, Object>> uploadPdf(@RequestParam("file") MultipartFile file) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (file.isEmpty()) {
                response.put("error", "File is empty");
                return ResponseEntity.badRequest().body(response);
            }

            if (!file.getContentType().equals("application/pdf")) {
                response.put("error", "Only PDF files are allowed");
                return ResponseEntity.badRequest().body(response);
            }

            // Extract text from PDF
            String content = pdfService.extractText(file);
            String title = file.getOriginalFilename();
            if (title == null || title.isEmpty()) {
                title = "Uploaded PDF " + System.currentTimeMillis();
            }

            // Create and store document
            Document doc = new Document(title, content);
            docs.add(doc);

            response.put("id", System.currentTimeMillis());
            response.put("message", "PDF uploaded successfully");
            response.put("title", title);
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            response.put("error", "Failed to process PDF: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @PostMapping("/add-url")
    public ResponseEntity<Map<String, Object>> addUrl(@RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            String url = request.get("url");
            if (url == null || url.trim().isEmpty()) {
                response.put("error", "URL is required");
                return ResponseEntity.badRequest().body(response);
            }

            // Extract text from URL
            String content = urlService.extractTextFromUrl(url);
            
            // Use URL as title or extract from content
            String title = url;
            if (content.length() > 100) {
                title = url + " - " + content.substring(0, 100).replaceAll("\n", " ").trim() + "...";
            }

            // Create and store document
            Document doc = new Document(title, content);
            docs.add(doc);

            response.put("id", System.currentTimeMillis());
            response.put("message", "URL added successfully");
            response.put("title", title);
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            response.put("error", "Failed to fetch URL: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @GetMapping("/ask")
    public ResponseEntity<String> ask(@RequestParam String query) {
        if (docs.isEmpty()) {
            return ResponseEntity.ok("Please upload a PDF or add a URL first!");
        }
        
        Document bestDoc = retriever.retrieve(docs, query);
        String answer = generator.generateAnswer(query, bestDoc);
        return ResponseEntity.ok(answer);
    }

    @GetMapping("/documents")
    public ResponseEntity<List<Map<String, String>>> getDocuments() {
        List<Map<String, String>> documentList = new ArrayList<>();
        for (Document doc : docs) {
            Map<String, String> docInfo = new HashMap<>();
            docInfo.put("title", doc.getTitle());
            docInfo.put("content", doc.getContent().substring(0, Math.min(100, doc.getContent().length())) + "...");
            documentList.add(docInfo);
        }
        return ResponseEntity.ok(documentList);
    }
}
