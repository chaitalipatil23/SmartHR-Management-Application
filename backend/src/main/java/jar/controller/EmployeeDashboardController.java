
package jar.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import jar.entity.Employee;
import jar.entity.User;
import jar.entity.Attendance;
import jar.entity.Leave;
import jar.entity.Payroll;

import jar.repository.EmployeeRepository;
import jar.repository.UserRepository;
import jar.repository.AttendanceRepository;
import jar.repository.LeaveRepository;
import jar.repository.PayrollRepository;

@RestController
@RequestMapping("/api/employee")
public class EmployeeDashboardController {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final AttendanceRepository attendanceRepository;
    private final LeaveRepository leaveRepository;
    private final PayrollRepository payrollRepository;

    public EmployeeDashboardController(
            EmployeeRepository employeeRepository,
            UserRepository userRepository,
            AttendanceRepository attendanceRepository,
            LeaveRepository leaveRepository,
            PayrollRepository payrollRepository) {

        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
        this.attendanceRepository = attendanceRepository;
        this.leaveRepository = leaveRepository;
        this.payrollRepository = payrollRepository;
    }

    private User getLoggedInEmployee(Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        if (user.getEmployeeId() == null ||
                !"EMPLOYEE".equals(user.getRole())) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "Employee access required");
        }

        return user;
    }

    // My Profile
    @GetMapping("/me")
    public ResponseEntity<Employee> getMyProfile(
            Authentication authentication) {

        User user = getLoggedInEmployee(authentication);

        Employee employee = employeeRepository
                .findById(user.getEmployeeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Employee not found"));

        return ResponseEntity.ok(employee);
    }

    // My Attendance
    @GetMapping("/attendance")
    public ResponseEntity<List<Attendance>> getMyAttendance(
            Authentication authentication) {

        User user = getLoggedInEmployee(authentication);

        return ResponseEntity.ok(
                attendanceRepository.findByEmployeeId(user.getEmployeeId()));
    }

    // My Leave History
    @GetMapping("/leaves")
    public ResponseEntity<List<Leave>> getMyLeaves(
            Authentication authentication) {

        User user = getLoggedInEmployee(authentication);

        return ResponseEntity.ok(
                leaveRepository.findByEmployeeId(user.getEmployeeId()));
    }

    // Apply for Leave
    @PostMapping("/leaves")
    public ResponseEntity<Leave> applyForLeave(
            @RequestBody Leave request,
            Authentication authentication) {

        User user = getLoggedInEmployee(authentication);

        if (request.getLeaveType() == null ||
                request.getLeaveType().isBlank() ||
                request.getStartDate() == null ||
                request.getEndDate() == null ||
                request.getReason() == null ||
                request.getReason().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please provide all leave details");
        }

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "End date cannot be before start date");
        }

        Leave leave = new Leave();
        leave.setEmployeeId(user.getEmployeeId());
        leave.setLeaveType(request.getLeaveType());
        leave.setStartDate(request.getStartDate());
        leave.setEndDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus("Pending");

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(leaveRepository.save(leave));
    }

    // My Payroll
    @GetMapping("/payroll")
    public ResponseEntity<List<Payroll>> getMyPayroll(
            Authentication authentication) {

        User user = getLoggedInEmployee(authentication);

        return ResponseEntity.ok(
                payrollRepository.findByEmployeeId(user.getEmployeeId()));
    }
}
