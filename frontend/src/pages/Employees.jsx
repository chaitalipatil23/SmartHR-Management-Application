
import { useState } from "react";
import { Plus, Search, RefreshCw } from "lucide-react";
import EmployeeDetails from "../components/EmployeeDetails";

function Employees({
  employees = [],
  loading,
  error,
  onAddEmployee,
  onEditEmployee,
  onDeleteEmployee,
  onRefresh
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const departments = [
    "All",
    ...new Set(
      employees.map(employee => employee.department).filter(Boolean)
    )
  ];

  const activeCount = employees.filter(
    employee => employee.status === "Active"
  ).length;

  const inactiveCount = employees.length - activeCount;

  const filteredEmployees = employees.filter(employee => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      employee.name?.toLowerCase().includes(search) ||
      employee.email?.toLowerCase().includes(search);

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    const matchesStatus =
      statusFilter === "All" ||
      employee.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Employee Management</h1>
          <p>Manage and organize your employee records.</p>
        </div>

        <button className="add-btn" onClick={onAddEmployee}>
          <Plus size={17} />
          Add Employee
        </button>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Employees</p>
          <h2>{employees.length}</h2>
        </div>

        <div className="stat-card">
          <p>Active Employees</p>
          <h2>{activeCount}</h2>
        </div>

        <div className="stat-card">
          <p>Inactive Employees</p>
          <h2>{inactiveCount}</h2>
        </div>
      </div>

      {/* Employee Directory */}
      <div className="table-card">
        <div className="table-heading">
          <div>
            <h2>Employee Directory</h2>
            <p>
              Showing {filteredEmployees.length} of {employees.length} employees
            </p>
          </div>

          <button
            className="view-btn"
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw size={15} />
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {/* Search and Filters */}
        <div className="employee-filters">
          <div className="search-box">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search name or email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={e => setDepartmentFilter(e.target.value)}
          >
            {departments.map(department => (
              <option key={department} value={department}>
                {department === "All" ? "All Departments" : department}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Employee Table */}
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="employee-empty">
                    Loading employees...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="8" className="employee-empty">
                    {error}
                  </td>
                </tr>
              ) : filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="8" className="employee-empty">
                    No matching employees found.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map(employee => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>

                    <td>
                      <div className="employee-info">
                        <div className="employee-avatar">
                          {(employee.name || "U").charAt(0).toUpperCase()}
                        </div>
                        <strong>{employee.name || "Unknown"}</strong>
                      </div>
                    </td>

                    <td>{employee.email || "—"}</td>
                    <td>{employee.department || "—"}</td>
                    <td>{employee.designation || "—"}</td>

                    <td>
                      ₹{Number(employee.salary || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span className={
                        employee.status === "Active"
                          ? "status active-status"
                          : "status leave-status"
                      }>
                        {employee.status || "Unknown"}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="view-btn"
                          onClick={() => setSelectedEmployee(employee)}
                        >
                          View
                        </button>

                        <button
                          className="view-btn"
                          onClick={() => onEditEmployee(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => onDeleteEmployee(employee.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employee Details */}
      {selectedEmployee && (
        <EmployeeDetails
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </>
  );
}

export default Employees;
