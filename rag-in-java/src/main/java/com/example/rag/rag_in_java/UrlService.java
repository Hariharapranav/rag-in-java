package com.example.rag.rag_in_java;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
public class UrlService {

    public String extractTextFromUrl(String url) throws IOException {
        try {
            Document doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                    .timeout(10000)
                    .get();
            
            // Remove script and style elements
            doc.select("script, style").remove();
            
            // Get text content
            String text = doc.body().text();
            
            // Clean up extra whitespace
            text = text.replaceAll("\\s+", " ").trim();
            
            return text;
        } catch (IOException e) {
            throw new IOException("Failed to fetch content from URL: " + url, e);
        }
    }
}

