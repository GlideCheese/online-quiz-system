package com.example.quiz;

import jakarta.persistence.*;

@Entity
public class Question {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String text;
    private String optionA, optionB, optionC, optionD;
    private String correctAnswer;

    // Getters and setters omitted for brevity
}
