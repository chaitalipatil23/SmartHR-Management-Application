package jar.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import jar.entity.Payroll;
import jar.repository.PayrollRepository;

@Service
public class PayrollService {

    private final PayrollRepository payrollRepository;

    public PayrollService(PayrollRepository payrollRepository) {
        this.payrollRepository = payrollRepository;
    }

    public Payroll addPayroll(Payroll payroll) {
        BigDecimal basic = payroll.getBasicSalary();
        BigDecimal allowances = payroll.getAllowances();
        BigDecimal deductions = payroll.getDeductions();

        if (basic == null || allowances == null || deductions == null) {
            throw new RuntimeException("Salary amounts are required");
        }

        BigDecimal netSalary = basic.add(allowances).subtract(deductions);

        if (netSalary.compareTo(BigDecimal.ZERO) < 0) {
            throw new RuntimeException("Net salary cannot be negative");
        }

        payroll.setNetSalary(netSalary);
        payroll.setPaymentStatus("Pending");

        return payrollRepository.save(payroll);
    }

    public List<Payroll> getAllPayroll() {
        return payrollRepository.findAll();
    }

    public Payroll getPayrollById(Long id) {
        return payrollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payroll not found"));
    }

    public Payroll updatePayroll(Long id, Payroll updatedPayroll) {
        Payroll payroll = getPayrollById(id);

        payroll.setEmployeeId(updatedPayroll.getEmployeeId());
        payroll.setBasicSalary(updatedPayroll.getBasicSalary());
        payroll.setAllowances(updatedPayroll.getAllowances());
        payroll.setDeductions(updatedPayroll.getDeductions());
        payroll.setMonth(updatedPayroll.getMonth());
        payroll.setPaymentDate(updatedPayroll.getPaymentDate());
        payroll.setPaymentStatus(updatedPayroll.getPaymentStatus());

        BigDecimal netSalary = payroll.getBasicSalary()
                .add(payroll.getAllowances())
                .subtract(payroll.getDeductions());

        if (netSalary.compareTo(BigDecimal.ZERO) < 0) {
            throw new RuntimeException("Net salary cannot be negative");
        }

        payroll.setNetSalary(netSalary);

        return payrollRepository.save(payroll);
    }

    public void deletePayroll(Long id) {
        payrollRepository.deleteById(id);
    }
}