package com.example.rag.rag_in_java;

import java.util.List;

public class Retriever {

    public Document retrieve(List<Document> documents, String query) {
        Document bestDoc = null;
        int bestScore = 0;

        for (Document doc : documents) {
            int score = calculateRelevance(doc.getContent(), query);
            if (score > bestScore) {
                bestScore = score;
                bestDoc = doc;
            }
        }

        return bestDoc;
    }

    private int calculateRelevance(String content, String query) {
        String[] queryWords = query.toLowerCase().split(" ");
        int score = 0;

        for (String word : queryWords) {
            if (content.toLowerCase().contains(word)) {
                score++;
            }
        }

        return score;
    }
}
