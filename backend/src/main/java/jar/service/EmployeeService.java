
package jar.service;

import java.util.List;
import java.util.UUID;
import java.time.LocalDateTime;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import jar.entity.Employee;
import jar.entity.User;
import jar.repository.EmployeeRepository;
import jar.repository.UserRepository;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    public EmployeeService(
            EmployeeRepository employeeRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            EmailService emailService) {

        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    private String hashToken(String token) {
        try {
            byte[] hash = MessageDigest.getInstance("SHA-256")
                    .digest(token.getBytes(java.nio.charset.StandardCharsets.UTF_8));

            return Base64.getEncoder().encodeToString(hash);

        } catch (Exception e) {
            throw new RuntimeException("Token generation failed");
        }
    }

    public Employee addEmployee(Employee employee) {

        if (userRepository.existsByEmail(employee.getEmail())) {
            throw new RuntimeException("Login account already exists for this email");
        }

        // Save employee
        Employee savedEmployee = employeeRepository.save(employee);

        // Generate secure password setup token
        byte[] randomBytes = new byte[32];
        new SecureRandom().nextBytes(randomBytes);

        String token = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        // Create employee login account
        User user = new User();

        user.setEmail(savedEmployee.getEmail());
        user.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
        user.setRole("EMPLOYEE");
        user.setEmployeeId(savedEmployee.getId());
        user.setSetupTokenHash(hashToken(token));
        user.setSetupTokenExpiry(LocalDateTime.now().plusHours(24));

        userRepository.save(user);

        // Send welcome email
        String setupLink = frontendUrl + "/set-password?token=" + token;

        emailService.sendEmail(
                savedEmployee.getEmail(),
                "Welcome to SmartHR - Create Your Password",
                "Hello " + savedEmployee.getName() + ",\n\n"
                + "Your SmartHR employee account has been created.\n\n"
                + "Click the link below to create your password:\n\n"
                + setupLink + "\n\n"
                + "This link expires in 24 hours and can only be used once.\n\n"
                + "Regards,\nSmartHR Team"
        );

        return savedEmployee;
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Employee not found with ID: " + id));
    }

    public Employee updateEmployee(Long id, Employee employeeDetails) {
        Employee employee = getEmployeeById(id);

        employee.setName(employeeDetails.getName());
        employee.setEmail(employeeDetails.getEmail());
        employee.setPhone(employeeDetails.getPhone());
        employee.setDepartment(employeeDetails.getDepartment());
        employee.setDesignation(employeeDetails.getDesignation());
        employee.setSalary(employeeDetails.getSalary());
        employee.setJoiningDate(employeeDetails.getJoiningDate());
        employee.setStatus(employeeDetails.getStatus());

        return employeeRepository.save(employee);
    }

    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }
}
