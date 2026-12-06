
import "./AddEmployee.css";

function EmployeeDetails({ employee, onClose }) {
  return (
    <div className="employee-modal">
      <div className="employee-form">

        <h2>Employee Details</h2>

        <div className="employee-details">

          <h3>{employee.name}</h3>

          <p><strong>Employee ID:</strong> {employee.id}</p>
          <p><strong>Email:</strong> {employee.email}</p>
          <p><strong>Phone:</strong> {employee.phone || "Not provided"}</p>
          <p><strong>Department:</strong> {employee.department || "Not assigned"}</p>
          <p><strong>Designation:</strong> {employee.designation || "Not assigned"}</p>
          <p><strong>Salary:</strong> ₹{Number(employee.salary || 0).toLocaleString("en-IN")}</p>
          <p><strong>Joining Date:</strong> {employee.joiningDate || "Not provided"}</p>
          <p><strong>Status:</strong> {employee.status}</p>

        </div>

        <div className="form-buttons">
          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
export default EmployeeDetails;