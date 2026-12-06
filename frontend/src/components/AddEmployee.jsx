
import { useState } from "react";
import { addEmployee } from "../services/employeeService";
import "./AddEmployee.css";

function AddEmployee({ onClose, onEmployeeAdded }) {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await addEmployee({
        ...employee,
        salary: Number(employee.salary),
      });

      alert("Employee added successfully!");
      onEmployeeAdded();
      onClose();
    } catch (err) {
      console.error(err);
      setError("Unable to add employee. Please check the details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-modal">
      <div className="employee-form">
        <h2>Add New Employee</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Full Name" value={employee.name}
            onChange={handleChange} required />

          <input name="email" type="email" placeholder="Email Address"
            value={employee.email} onChange={handleChange} required />

          <input name="phone" placeholder="Phone Number"
            value={employee.phone} onChange={handleChange} />

          <input name="department" placeholder="Department"
            value={employee.department} onChange={handleChange} />

          <input name="designation" placeholder="Designation"
            value={employee.designation} onChange={handleChange} />

          <input name="salary" type="number" min="0" placeholder="Salary"
            value={employee.salary} onChange={handleChange} required />

          <label>Joining Date</label>
          <input name="joiningDate" type="date"
            value={employee.joiningDate} onChange={handleChange} />

          <select name="status" value={employee.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          {error && <p className="form-error">{error}</p>}

          <div className="form-buttons">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>

            <button type="submit" disabled={loading} className="save-btn">
              {loading ? "Saving..." : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;