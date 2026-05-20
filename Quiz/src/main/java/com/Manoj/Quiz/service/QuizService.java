package com.Manoj.Quiz.service;

import com.Manoj.Quiz.dao.DaoQuiz;
import com.Manoj.Quiz.dao.QuestionDao;
import com.Manoj.Quiz.model.Question;
import com.Manoj.Quiz.model.QuestionWrapper;
import com.Manoj.Quiz.model.Quiz;
import com.Manoj.Quiz.model.Response;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class QuizService {

    @Autowired
    private DaoQuiz daoQuiz;
    @Autowired
    QuestionDao questionDao;

    public ResponseEntity<String> createQuiz(String category, int numQ, String title) {
        List<Question> questions = questionDao.findRandomQuestionsByCategory(category, numQ);

        Quiz quiz = new Quiz();
        quiz.setTitle(title);
        quiz.setQuestions(questions);
        daoQuiz.save(quiz);

        return new ResponseEntity<>("Success", HttpStatus.CREATED);

    }

    public ResponseEntity<List<QuestionWrapper>> getQuizQuestions(int id) {
        Optional<Quiz> quiz = daoQuiz.findById(id);
        List<Question> questionsFromdb = quiz.get().getQuestions();
        List<QuestionWrapper> questionsforUser = new ArrayList<>();

        for (Question question : questionsFromdb) {
            QuestionWrapper questionWrapper = new QuestionWrapper(question.getId(), question.getQuestionTitle(),
                    question.getOption1(), question.getOption2(), question.getOption3(), question.getOption4());
            questionsforUser.add(questionWrapper);

        }
        return new ResponseEntity<>(questionsforUser, HttpStatus.OK);

    }

    public ResponseEntity<Integer> getResult(Integer id, List<Response> responses) {
        Quiz quiz = daoQuiz.findById(id).get();
        List<Question> questions = quiz.getQuestions();

        int right = 0;
        int i = 0;
        for (Response response : responses) {
            if (response.getResponse().equals(questions.get(i).getRightAnswer()))
                right++;
            i++;

        }

        return new ResponseEntity<>(right, HttpStatus.OK);
    }
}
