package jar.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import jar.entity.Employee;

@Repository 
public interface EmployeeRepository extends JpaRepository<Employee,Long> {

}