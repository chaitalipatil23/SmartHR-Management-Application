
import { useState } from "react";
import { updateEmployee } from "../services/employeeService";
import "./AddEmployee.css";

function EditEmployee({ employee, onClose, onEmployeeUpdated }) {
  const [formData, setFormData] = useState({
    name: employee.name || "",
    email: employee.email || "",
    phone: employee.phone || "",
    department: employee.department || "",
    designation: employee.designation || "",
    salary: employee.salary ?? "",
    joiningDate: employee.joiningDate || "",
    status: employee.status || "Active",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await updateEmployee(employee.id, {
        ...formData,
        salary: Number(formData.salary),
      });

      alert("Employee updated successfully!");
      await onEmployeeUpdated();
      onClose();
    } catch (err) {
      console.error("Error updating employee:", err);
      setError("Unable to update employee. Please check the details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-modal">
      <div className="employee-form">
        <h2>Edit Employee</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <input
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
          />

          <input
            name="designation"
            placeholder="Designation"
            value={formData.designation}
            onChange={handleChange}
          />

          <input
            name="salary"
            type="number"
            min="0"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />

          <label>Joining Date</label>
          <input
            name="joiningDate"
            type="date"
            value={formData.joiningDate}
            onChange={handleChange}
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          {error && <p className="form-error">{error}</p>}

          <div className="form-buttons">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditEmployee;
