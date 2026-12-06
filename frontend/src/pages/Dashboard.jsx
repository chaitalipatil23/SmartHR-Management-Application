
import {
  Users,
  Building2,
  UserCheck,
  UserX,
  Plus,
  RefreshCw,
  TrendingUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Activity,
  CalendarDays
} from "lucide-react";

import "./Dashboard.css";

function Dashboard({
  employees = [],
  loading,
  error,
  totalEmployees,
  totalDepartments,
  activeEmployees,
  inactiveEmployees,
  onRefresh,
  onAddEmployee,
  onEditEmployee,
  onDeleteEmployee
}) {
  const activePercentage = totalEmployees
    ? Math.round((activeEmployees / totalEmployees) * 100)
    : 0;

  const inactivePercentage = totalEmployees
    ? Math.round((inactiveEmployees / totalEmployees) * 100)
    : 0;

  const departmentData = Object.entries(
    employees.reduce((result, employee) => {
      const department = employee.department || "Unassigned";
      result[department] = (result[department] || 0) + 1;
      return result;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxDepartmentCount = Math.max(
    ...departmentData.map(item => item[1]),
    1
  );

  const recentEmployees = [...employees]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="admin-dashboard">

      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            <Activity size={14} /> WORKFORCE OVERVIEW
          </span>

          <h1>Dashboard Overview</h1>

          <p>
            Welcome back! Here's what's happening with your workforce today.
          </p>
        </div>

        <div className="dashboard-welcome-actions">
          <button
            className="dashboard-refresh-btn"
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            className="dashboard-add-btn"
            onClick={onAddEmployee}
          >
            <Plus size={17} />
            Add Employee
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats-grid">

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <div className="dashboard-stat-icon stat-purple">
              <Users size={22} />
            </div>
            <span className="dashboard-stat-label">TOTAL</span>
          </div>

          <h2>{totalEmployees}</h2>
          <p>Total Employees</p>

          <div className="dashboard-stat-bottom">
            <span>Registered workforce</span>
            <Users size={15} />
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <div className="dashboard-stat-icon stat-blue">
              <Building2 size={22} />
            </div>
            <span className="dashboard-stat-label">TEAMS</span>
          </div>

          <h2>{totalDepartments}</h2>
          <p>Departments</p>

          <div className="dashboard-stat-bottom">
            <span>Organizational units</span>
            <BriefcaseBusiness size={15} />
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <div className="dashboard-stat-icon stat-green">
              <UserCheck size={22} />
            </div>
            <span className="dashboard-stat-trend">
              <ArrowUpRight size={14} />
              {activePercentage}%
            </span>
          </div>

          <h2>{activeEmployees}</h2>
          <p>Active Employees</p>

          <div className="dashboard-stat-bottom">
            <span>Currently active</span>
            <UserCheck size={15} />
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <div className="dashboard-stat-icon stat-orange">
              <UserX size={22} />
            </div>
            <span className="dashboard-stat-label">STATUS</span>
          </div>

          <h2>{inactiveEmployees}</h2>
          <p>Inactive Employees</p>

          <div className="dashboard-stat-bottom">
            <span>Inactive or other status</span>
            <UserX size={15} />
          </div>
        </div>

      </div>

      {/* Analytics */}
      <div className="dashboard-analytics-grid">

        {/* Employee Status */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Employee Status</h2>
              <p>Workforce activity distribution</p>
            </div>
            <div className="dashboard-panel-icon">
              <Activity size={18} />
            </div>
          </div>

          <div className="status-chart-content">

            <div
              className="status-donut"
              style={{
                background: `conic-gradient(
                  #20b982 0% ${activePercentage}%,
                  #f3a642 ${activePercentage}% 100%
                )`
              }}
            >
              <div className="status-donut-center">
                <strong>{totalEmployees}</strong>
                <span>Employees</span>
              </div>
            </div>

            <div className="status-legend">
              <div className="status-legend-item">
                <span className="legend-dot active-dot" />
                <div>
                  <strong>Active</strong>
                  <span>{activeEmployees} employees</span>
                </div>
                <b>{activePercentage}%</b>
              </div>

              <div className="status-legend-item">
                <span className="legend-dot inactive-dot" />
                <div>
                  <strong>Inactive</strong>
                  <span>{inactiveEmployees} employees</span>
                </div>
                <b>{inactivePercentage}%</b>
              </div>
            </div>

          </div>
        </div>

        {/* Department Distribution */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Department Overview</h2>
              <p>Employees across departments</p>
            </div>
            <div className="dashboard-panel-icon">
              <Building2 size={18} />
            </div>
          </div>

          {departmentData.length === 0 ? (
            <div className="dashboard-chart-empty">
              <Building2 size={30} />
              <p>No department data available.</p>
            </div>
          ) : (
            <div className="department-chart">
              {departmentData.map(([department, count]) => (
                <div className="department-bar-item" key={department}>
                  <div className="department-bar-label">
                    <span>{department}</span>
                    <strong>{count}</strong>
                  </div>

                  <div className="department-bar-track">
                    <div
                      className="department-bar-fill"
                      style={{
                        width: `${(count / maxDepartmentCount) * 100}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Recent Employees */}
      <div className="dashboard-panel dashboard-recent-panel">

        <div className="dashboard-panel-heading">
          <div>
            <h2>Recent Employees</h2>
            <p>Latest employee records in your organization</p>
          </div>

          <button
            className="dashboard-refresh-small"
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="dashboard-table-message">
            <RefreshCw size={22} className="dashboard-spin" />
            <p>Loading employee records...</p>
          </div>
        ) : error ? (
          <div className="dashboard-table-message dashboard-error">
            <p>{error}</p>
          </div>
        ) : recentEmployees.length === 0 ? (
          <div className="dashboard-table-message">
            <Users size={28} />
            <p>No employees found. Add your first employee!</p>
            <button
              className="dashboard-add-btn"
              onClick={onAddEmployee}
            >
              <Plus size={16} />
              Add Employee
            </button>
          </div>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Joining Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {recentEmployees.map(employee => (
                  <tr key={employee.id}>

                    <td>
                      <div className="dashboard-employee-info">
                        <div className="dashboard-employee-avatar">
                          {(employee.name || "U").charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{employee.name || "Unknown"}</strong>
                          <span>{employee.email || "No email"}</span>
                        </div>
                      </div>
                    </td>

                    <td>{employee.department || "—"}</td>

                    <td>{employee.designation || "—"}</td>

                    <td>
                      <span className="dashboard-date">
                        <CalendarDays size={14} />
                        {formatDate(employee.joiningDate)}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`dashboard-status ${
                          employee.status === "Active"
                            ? "dashboard-status-active"
                            : "dashboard-status-inactive"
                        }`}
                      >
                        {employee.status || "Unknown"}
                      </span>
                    </td>

                    <td>
                      <div className="dashboard-row-actions">
                        <button
                          className="dashboard-edit-btn"
                          onClick={() => onEditEmployee(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="dashboard-delete-btn"
                          onClick={() => onDeleteEmployee(employee.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="dashboard-table-footer">
          Showing {recentEmployees.length} of {employees.length} employees
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
