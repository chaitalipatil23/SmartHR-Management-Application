
package jar.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jar.dto.AuthResponse;
import jar.dto.LoginRequest;
import jar.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginRequest request) {

        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/set-password")
    public ResponseEntity<String> setPassword(
            @RequestBody Map<String, String> request) {

        authService.setEmployeePassword(
                request.get("token"),
                request.get("password")
        );

        return ResponseEntity.ok(
                "Password created successfully!");
    }
}
