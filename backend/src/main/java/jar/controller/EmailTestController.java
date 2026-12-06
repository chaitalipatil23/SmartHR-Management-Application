
package jar.controller;

import jar.service.EmailService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
public class EmailTestController {

    @Autowired
    private EmailService emailService;

    @PostMapping("/test")
    public ResponseEntity<String> testEmail(
            @RequestParam String to) {

        try {
            emailService.sendEmail(
                to,
                "SmartHR Email Test",
                "Hello!\n\n" +
                "Your Smart Employee Management System " +
                "email notification service is working successfully.\n\n" +
                "Regards,\nSmartHR Team"
            );

            return ResponseEntity.ok(
                "Test email sent successfully!"
            );

        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(
                "Unable to send email. Please check SMTP configuration."
            );
        }
    }
}
