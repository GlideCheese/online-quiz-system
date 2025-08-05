package com.example.quiz;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class QuestionService {
    @Autowired
    private QuestionRepository repo;

    public List<Question> getAll() {
        return repo.findAll();
    }

    public void save(Question q) {
        repo.save(q);
    }
}
