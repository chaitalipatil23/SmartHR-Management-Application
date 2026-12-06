
import { useEffect, useState } from "react";
import {
  RefreshCw,
  Trash2,
  Check,
  X,
  CalendarDays,
  Clock3,
  CheckCircle,
  FileText
} from "lucide-react";

import {
  getAllLeaves,
  updateLeave,
  deleteLeave
} from "../services/leaveService";

import { getAllEmployees } from "../services/employeeService";

function Leave() {
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [leaveData, employeeData] = await Promise.all([
        getAllLeaves(),
        getAllEmployees()
      ]);

      setLeaves(leaveData);
      setEmployees(employeeData);
    } catch (err) {
      console.error(err);
      setError("Unable to load leave records. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatus = async (leave, status) => {
    try {
      setUpdatingId(leave.id);

      await updateLeave(leave.id, {
        ...leave,
        status
      });

      await fetchData();
    } catch (err) {
      alert("Unable to update leave status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this leave record?")) {
      return;
    }

    try {
      await deleteLeave(id);
      await fetchData();
    } catch (err) {
      alert("Unable to delete leave record.");
    }
  };

  const getEmployeeName = (employeeId) => {
    const employee = employees.find(
      item => Number(item.id) === Number(employeeId)
    );

    return employee?.name || "Unknown Employee";
  };

  const pending = leaves.filter(
    item => item.status?.toLowerCase() === "pending"
  ).length;

  const approved = leaves.filter(
    item => item.status?.toLowerCase() === "approved"
  ).length;

  const rejected = leaves.filter(
    item => item.status?.toLowerCase() === "rejected"
  ).length;

  return (
    <div className="page-content leave-management">

      <div className="page-header">
        <div>
          <span className="page-eyebrow">HR OPERATIONS</span>
          <h1>Leave Management</h1>
          <p>Review employee leave applications and manage approvals.</p>
        </div>

        <button className="primary-btn" onClick={fetchData}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="leave-summary-grid">
        <SummaryCard
          icon={<FileText />}
          title="Total Applications"
          value={leaves.length}
          color="blue"
        />

        <SummaryCard
          icon={<Clock3 />}
          title="Pending"
          value={pending}
          color="orange"
        />

        <SummaryCard
          icon={<CheckCircle />}
          title="Approved"
          value={approved}
          color="green"
        />

        <SummaryCard
          icon={<X />}
          title="Rejected"
          value={rejected}
          color="red"
        />
      </div>

      {/* APPLICATION TABLE */}
      <div className="employee-table-container leave-table-panel">
        <div className="leave-table-heading">
          <div>
            <h2>Leave Applications</h2>
            <p>View and manage all employee leave requests.</p>
          </div>

          <span className="leave-count">
            {leaves.length} Applications
          </span>
        </div>

        {error && <div className="leave-error">{error}</div>}

        {loading ? (
          <div className="leave-empty-state">
            Loading leave applications...
          </div>
        ) : leaves.length === 0 ? (
          <div className="leave-empty-state">
            <CalendarDays size={38} />
            <h3>No Leave Applications</h3>
            <p>Employee leave requests will appear here.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {leaves.map(leave => (
                  <tr key={leave.id}>
                    <td>#{leave.id}</td>

                    <td>
                      <strong>{getEmployeeName(leave.employeeId)}</strong>
                    </td>

                    <td>{leave.leaveType}</td>
                    <td>{leave.startDate}</td>
                    <td>{leave.endDate}</td>

                    <td className="leave-reason">
                      {leave.reason || "Not provided"}
                    </td>

                    <td>
                      <LeaveStatus status={leave.status} />
                    </td>

                    <td>
                      <div className="leave-actions">
                        {leave.status?.toLowerCase() === "pending" && (
                          <>
                            <button
                              className="leave-approve-btn"
                              disabled={updatingId === leave.id}
                              onClick={() => handleStatus(leave, "Approved")}
                              title="Approve leave"
                            >
                              <Check size={15} />
                              Approve
                            </button>

                            <button
                              className="leave-reject-btn"
                              disabled={updatingId === leave.id}
                              onClick={() => handleStatus(leave, "Rejected")}
                              title="Reject leave"
                            >
                              <X size={15} />
                              Reject
                            </button>
                          </>
                        )}

                        <button
                          className="leave-delete-btn"
                          onClick={() => handleDelete(leave.id)}
                          title="Delete leave"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryCard({ icon, title, value, color }) {
  return (
    <div className="leave-summary-card">
      <div className={`leave-summary-icon ${color}`}>
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

function LeaveStatus({ status }) {
  const value = status || "Pending";

  return (
    <span className={`leave-status ${value.toLowerCase()}`}>
      {value}
    </span>
  );
}

export default Leave;
