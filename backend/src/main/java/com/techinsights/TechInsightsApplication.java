package com.techinsights;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class TechInsightsApplication {
    public static void main(String[] args) {
        SpringApplication.run(TechInsightsApplication.class, args);
        System.out.println("✅ Tech Insights Backend is running on http://localhost:8080");
    }
}