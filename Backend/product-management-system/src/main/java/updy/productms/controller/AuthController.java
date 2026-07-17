package updy.productms.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import updy.productms.DTO.AuthRequest;
import updy.productms.DTO.AuthResponse;
import updy.productms.model.User;
import updy.productms.repository.UserRepository;
import updy.productms.security.JwtUtil;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://localhost:5174"})
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil,
                          UserRepository userRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        System.out.println("LOGIN ATTEMPT - Username: " + request.getUsername());
        
        try {
            // Use AuthenticationManager to authenticate
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsername(),
                            request.getPassword()
                    )
            );

            System.out.println("AUTHENTICATION SUCCESSFUL");
            
            // Get the authenticated user
            String username = authentication.getName();
            Optional<User> optionalUser = userRepository.findByUsername(username);
            
            if (optionalUser.isEmpty()) {
                System.out.println("USER NOT FOUND IN DATABASE AFTER AUTH");
                return ResponseEntity.status(401).build();
            }

            User user = optionalUser.get();
            
            // Generate JWT token
            String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name());
            
            System.out.println("TOKEN GENERATED SUCCESSFULLY");
            
            return ResponseEntity.ok(new AuthResponse(token, user.getRole().name(), user.getUsername()));
            
        } catch (Exception e) {
            System.out.println("AUTHENTICATION FAILED: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(401).build();
        }
    }
}
