
package jar.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import jar.entity.User;
import jar.repository.UserRepository;

@Configuration
public class DataInitializer {

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    @Bean
    public CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (!userRepository.existsByEmail(adminEmail)) {

                User admin = new User();

                admin.setEmail(adminEmail);
                admin.setPassword(
                    passwordEncoder.encode(adminPassword));
                admin.setRole("ADMIN");

                userRepository.save(admin);

                System.out.println("Admin account created successfully!");
            }
        };
    }
}
