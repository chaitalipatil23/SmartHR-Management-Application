
package jar.service;

import java.util.List;

import org.springframework.stereotype.Service;

import jar.entity.Department;
import jar.repository.DepartmentRepository;

@Service
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    // Add Department
    public Department addDepartment(Department department) {

        if (departmentRepository.existsByNameIgnoreCase(department.getName())) {
            throw new RuntimeException("Department already exists!");
        }

        return departmentRepository.save(department);
    }

    // Get All Departments
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    // Get Department By ID
    public Department getDepartmentById(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found!"));
    }

    // Update Department
    public Department updateDepartment(Long id, Department details) {

        Department department = getDepartmentById(id);

        if (!department.getName().equalsIgnoreCase(details.getName())
                && departmentRepository.existsByNameIgnoreCase(details.getName())) {
            throw new RuntimeException("Department name already exists!");
        }

        department.setName(details.getName());
        department.setDescription(details.getDescription());

        return departmentRepository.save(department);
    }

    // Delete Department
    public void deleteDepartment(Long id) {
        Department department = getDepartmentById(id);
        departmentRepository.delete(department);
    }
}
