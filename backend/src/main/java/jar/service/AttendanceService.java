package jar.service;

import java.util.List;

import org.springframework.stereotype.Service;

import jar.entity.Attendance;
import jar.repository.AttendanceRepository;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    public AttendanceService(AttendanceRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }

    // Mark attendance
    public Attendance markAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    // Get all attendance records
    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    // Get attendance by ID
    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance not found"));
    }

    // Update attendance
    public Attendance updateAttendance(Long id, Attendance updatedAttendance) {

        Attendance attendance = getAttendanceById(id);

        attendance.setEmployeeId(updatedAttendance.getEmployeeId());
        attendance.setAttendanceDate(updatedAttendance.getAttendanceDate());
        attendance.setStatus(updatedAttendance.getStatus());

        return attendanceRepository.save(attendance);
    }

    // Delete attendance
    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }
}