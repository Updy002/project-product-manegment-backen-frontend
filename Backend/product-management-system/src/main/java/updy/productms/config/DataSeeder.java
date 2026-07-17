package updy.productms.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import updy.productms.model.Role;
import updy.productms.model.User;
import updy.productms.repository.UserRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        userRepository.findByUsername("admin").ifPresentOrElse(
            existingAdmin -> {
                // Update existing admin user with proper BCrypt password
                existingAdmin.setPassword(passwordEncoder.encode("admin123"));
                userRepository.save(existingAdmin);
            },
            () -> {
                // Create new admin user
                userRepository.save(User.builder()
                        .username("admin")
                        .password(passwordEncoder.encode("admin123"))
                        .role(Role.ADMIN)
                        .build());
            }
        );

        userRepository.findByUsername("user").ifPresentOrElse(
            existingUser -> {
                // Update existing user with proper BCrypt password
                existingUser.setPassword(passwordEncoder.encode("user123"));
                userRepository.save(existingUser);
            },
            () -> {
                // Create new user
                userRepository.save(User.builder()
                        .username("user")
                        .password(passwordEncoder.encode("user123"))
                        .role(Role.USER)
                        .build());
            }
        );
    }
}
