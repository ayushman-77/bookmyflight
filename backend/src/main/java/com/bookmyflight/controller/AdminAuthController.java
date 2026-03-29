package com.bookmyflight.controller;

import lombok.Data;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * AdminAuthController — simple password-based admin authentication.
 *
 * Design Pattern: Facade Pattern — hides credential-check complexity
 * behind a single clean endpoint. In a production app this would use
 * Spring Security with JWT; here a hardcoded password is used per
 * the assignment scope (no user registration required).
 *
 * The password is: admin123
 */
@RestController
@RequestMapping("/api/admin")
public class AdminAuthController {

    // In production: store hashed password in DB / env variable.
    private static final String ADMIN_PASSWORD = "admin123";

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (ADMIN_PASSWORD.equals(request.getPassword())) {
            // Return a simple token (timestamp-based) — sufficient for this assignment.
            // In production: return a proper JWT.
            String token = "admin-session-" + System.currentTimeMillis();
            return ResponseEntity.ok(Map.of(
                "success", true,
                "token", token,
                "message", "Login successful"
            ));
        }
        return ResponseEntity.status(401).body(Map.of(
            "success", false,
            "message", "Invalid password"
        ));
    }

    @Data
    public static class LoginRequest {
        private String password;
    }
}
