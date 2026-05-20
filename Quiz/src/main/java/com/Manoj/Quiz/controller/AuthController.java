package com.Manoj.Quiz.controller;

import com.Manoj.Quiz.dto.AuthRequest;
import com.Manoj.Quiz.dto.AuthResponse;
import com.Manoj.Quiz.dto.RegisterRequest;
import com.Manoj.Quiz.model.User;
import com.Manoj.Quiz.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest req) {
        String role = req.getRole() == null ? "USER" : req.getRole().toUpperCase();
        Optional<User> u = authService.register(req.getUsername(), req.getPassword(), role);
        if (u.isEmpty()) {
            return new ResponseEntity<>("Username already exists", HttpStatus.CONFLICT);
        }
        return new ResponseEntity<>("Registered", HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest req) {
        String token = authService.login(req.getUsername(), req.getPassword());
        return new ResponseEntity<>(new AuthResponse(token), HttpStatus.OK);
    }
}
