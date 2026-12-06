
package jar.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role;

    @Column(unique = true)
    private String setupTokenHash;

    private LocalDateTime setupTokenExpiry;

    private Long employeeId;

    public User() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public String getSetupTokenHash() {
        return setupTokenHash;
    }

    public void setSetupTokenHash(String setupTokenHash) {
        this.setupTokenHash = setupTokenHash;
    }

    public LocalDateTime getSetupTokenExpiry() {
        return setupTokenExpiry;
    }

    public void setSetupTokenExpiry(LocalDateTime setupTokenExpiry) {
        this.setupTokenExpiry = setupTokenExpiry;
    }
}
