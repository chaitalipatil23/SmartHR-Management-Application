
package jar.service;

import java.util.List;

import org.springframework.stereotype.Service;

import jar.entity.Leave;
import jar.entity.Employee;
import jar.repository.LeaveRepository;
import jar.repository.EmployeeRepository;

@Service
public class LeaveService {

    private final LeaveRepository leaveRepository;
    private final EmployeeRepository employeeRepository;
    private final EmailService emailService;

    public LeaveService(
            LeaveRepository leaveRepository,
            EmployeeRepository employeeRepository,
            EmailService emailService) {

        this.leaveRepository = leaveRepository;
        this.employeeRepository = employeeRepository;
        this.emailService = emailService;
    }

    public Leave applyLeave(Leave leave) {
        leave.setStatus("Pending");
        return leaveRepository.save(leave);
    }

    public List<Leave> getAllLeaves() {
        return leaveRepository.findAll();
    }

    public Leave getLeaveById(Long id) {
        return leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));
    }

    public Leave updateLeave(Long id, Leave updatedLeave) {

        Leave leave = getLeaveById(id);

        String oldStatus = leave.getStatus();

        leave.setEmployeeId(updatedLeave.getEmployeeId());
        leave.setLeaveType(updatedLeave.getLeaveType());
        leave.setStartDate(updatedLeave.getStartDate());
        leave.setEndDate(updatedLeave.getEndDate());
        leave.setReason(updatedLeave.getReason());
        leave.setStatus(updatedLeave.getStatus());

        Leave savedLeave = leaveRepository.save(leave);

        // Send email only when status changes to Approved or Rejected
        String newStatus = savedLeave.getStatus();

        if (newStatus != null &&
                !newStatus.equalsIgnoreCase(oldStatus == null ? "" : oldStatus) &&
                (newStatus.equalsIgnoreCase("Approved")
                || newStatus.equalsIgnoreCase("Rejected"))) {

            try {
                Employee employee = employeeRepository
                        .findById(savedLeave.getEmployeeId())
                        .orElseThrow(() -> new RuntimeException("Employee not found"));

                String subject = "Leave Request " + newStatus;

                String body =
                        "Hello " + employee.getName() + ",\n\n" +
                        "Your leave request has been " + newStatus + ".\n\n" +
                        "Leave Type: " + savedLeave.getLeaveType() + "\n" +
                        "Start Date: " + savedLeave.getStartDate() + "\n" +
                        "End Date: " + savedLeave.getEndDate() + "\n\n" +
                        "Regards,\nSmartHR Team";

                emailService.sendEmail(
                        employee.getEmail(),
                        subject,
                        body
                );

            } catch (Exception e) {
                System.err.println("Leave notification email failed: "
                        + e.getMessage());
            }
        }

        return savedLeave;
    }

    public void deleteLeave(Long id) {
        leaveRepository.deleteById(id);
    }
}
