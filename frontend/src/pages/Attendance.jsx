
import { useEffect, useState } from "react";
import { Plus, RefreshCw, Trash2, CalendarCheck, Users, UserX } from "lucide-react";

import {
  getAllAttendance,
  markAttendance,
  deleteAttendance
} from "../services/attendanceService";

import { getAllEmployees } from "../services/employeeService";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    employeeId: "",
    attendanceDate: new Date().toLocaleDateString("en-CA"),
    status: "Present"
  });

  const fetchData = async () => {
    try {
      setLoading(true);

      const [attendanceData, employeeData] = await Promise.all([
        getAllAttendance(),
        getAllEmployees()
      ]);

      setAttendance(attendanceData || []);
      setEmployees(employeeData || []);
    } catch (error) {
      console.error(error);
      alert("Unable to load attendance data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.employeeId) {
      alert("Please select an employee.");
      return;
    }

    try {
      setSaving(true);

      await markAttendance({
        ...form,
        employeeId: Number(form.employeeId)
      });

      alert("Attendance marked successfully!");

      setForm({
        employeeId: "",
        attendanceDate: new Date().toLocaleDateString("en-CA"),
        status: "Present"
      });

      await fetchData();
    } catch (error) {
      console.error(error);
      alert("Unable to mark attendance.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this attendance record?")) return;

    try {
      await deleteAttendance(id);
      await fetchData();
    } catch (error) {
      console.error(error);
      alert("Unable to delete attendance.");
    }
  };

  const presentCount = attendance.filter(
    record => record.status === "Present"
  ).length;

  const absentCount = attendance.filter(
    record => record.status === "Absent"
  ).length;

  const halfDayCount = attendance.filter(
    record => record.status === "Half Day"
  ).length;

  return (
    <div className="attendance-page">

      {/* Heading */}
      <div className="page-heading">
        <div>
          <h1>Attendance Management</h1>
          <p>Track and manage employee attendance records.</p>
        </div>

        <button
          className="view-btn"
          onClick={fetchData}
          disabled={loading}
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <CalendarCheck size={21} />
          </div>
          <p>Present Records</p>
          <h2>{presentCount}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <Users size={21} />
          </div>
          <p>Half Day Records</p>
          <h2>{halfDayCount}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <UserX size={21} />
          </div>
          <p>Absent Records</p>
          <h2>{absentCount}</h2>
        </div>
      </div>

      {/* Mark Attendance Form */}
      <div className="table-card attendance-form-card">
        <div className="table-heading">
          <div>
            <h2>Mark Attendance</h2>
            <p>Select an employee and enter attendance details.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="attendance-form">

          <div className="form-group">
            <label>Employee</label>
            <select
              value={form.employeeId}
              onChange={e =>
                setForm({ ...form, employeeId: e.target.value })
              }
              required
            >
              <option value="">Select Employee</option>

              {employees.map(employee => (
                <option key={employee.id} value={employee.id}>
                  {employee.name} (ID: {employee.id})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Attendance Date</label>
            <input
              type="date"
              value={form.attendanceDate}
              onChange={e =>
                setForm({ ...form, attendanceDate: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={form.status}
              onChange={e =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Half Day">Half Day</option>
            </select>
          </div>

          <div className="attendance-submit">
            <button
              type="submit"
              className="add-btn"
              disabled={saving}
            >
              <Plus size={16} />
              {saving ? "Saving..." : "Mark Attendance"}
            </button>
          </div>

        </form>
      </div>

      {/* Attendance Records */}
      <div className="table-card attendance-records-card">
        <div className="table-heading">
          <div>
            <h2>Attendance Records</h2>
            <p>{attendance.length} records available</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee ID</th>
                <th>Employee Name</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">Loading attendance...</td>
                </tr>
              ) : attendance.length === 0 ? (
                <tr>
                  <td colSpan="6">No attendance records found.</td>
                </tr>
              ) : (
                attendance.map(record => {
                  const employee = employees.find(
                    item => item.id === record.employeeId
                  );

                  return (
                    <tr key={record.id}>
                      <td>{record.id}</td>
                      <td>{record.employeeId}</td>
                      <td>{employee?.name || "Unknown"}</td>
                      <td>{record.attendanceDate}</td>

                      <td>
                        <span
                          className={`attendance-status ${
                            record.status === "Present"
                              ? "attendance-present"
                              : record.status === "Absent"
                                ? "attendance-absent"
                                : "attendance-halfday"
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(record.id)}
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Attendance;
