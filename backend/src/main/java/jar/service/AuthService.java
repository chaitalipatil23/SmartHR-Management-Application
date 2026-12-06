
package jar.service;

import java.time.LocalDateTime;
import java.security.MessageDigest;
import java.util.Base64;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import jar.dto.AuthResponse;
import jar.dto.LoginRequest;
import jar.entity.User;
import jar.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // Employee and Admin Login
    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"));

        if (user.getPassword() == null ||
                !passwordEncoder.matches(
                        request.getPassword(), user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password");
        }

        String token = jwtService.generateToken(
                user.getEmail(), user.getRole());

        return new AuthResponse(
                token,
                user.getEmail(),
                user.getRole(),
                user.getEmployeeId());
    }

    // Employee creates their own password
    public void setEmployeePassword(String token, String password) {

        if (token == null || token.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid setup link");
        }

        if (password == null || password.length() < 8) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Password must contain at least 8 characters");
        }

        try {
            byte[] hash = MessageDigest.getInstance("SHA-256")
                    .digest(token.getBytes(
                            java.nio.charset.StandardCharsets.UTF_8));

            String tokenHash = Base64.getEncoder()
                    .encodeToString(hash);

            User user = userRepository.findBySetupTokenHash(tokenHash)
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Invalid or already used setup link"));

            if (user.getSetupTokenExpiry() == null ||
                    user.getSetupTokenExpiry().isBefore(LocalDateTime.now())) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Setup link has expired");
            }

            user.setPassword(passwordEncoder.encode(password));

            // Make setup link single-use
            user.setSetupTokenHash(null);
            user.setSetupTokenExpiry(null);

            userRepository.save(user);

        } catch (ResponseStatusException e) {
            throw e;
        } catch (Exception e) {
            throw new RuntimeException("Unable to set password");
        }
    }
}
