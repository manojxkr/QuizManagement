package com.Manoj.Quiz.dao;

import com.Manoj.Quiz.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DaoQuiz extends JpaRepository<Quiz,Integer> {
}
