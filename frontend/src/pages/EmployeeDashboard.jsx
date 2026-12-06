
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  User,
  CalendarCheck,
  Mail,
  Phone,
  Building2,
  Briefcase,
  CalendarDays,
  Wallet,
  LogOut,
  Search,
  Bell,
  Menu,
  Clock3,
  FileText,
  Receipt,
  Send
} from "lucide-react";

import api from "../services/api";
import "./EmployeeDashboard.css";

function EmployeeDashboard({ onLogout }) {
  const [employee, setEmployee] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [payroll, setPayroll] = useState([]);

  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");
  const [leaveMessage, setLeaveMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [leaveForm, setLeaveForm] = useState({
    leaveType: "Casual Leave",
    startDate: "",
    endDate: "",
    reason: ""
  });

  const fetchDashboardData = async () => {
    try {
      const [
        profileResponse,
        attendanceResponse,
        leaveResponse,
        payrollResponse
      ] = await Promise.all([
        api.get("/api/employee/me"),
        api.get("/api/employee/attendance"),
        api.get("/api/employee/leaves"),
        api.get("/api/employee/payroll")
      ]);

      setEmployee(profileResponse.data);
      setAttendance(attendanceResponse.data);
      setLeaves(leaveResponse.data);
      setPayroll(payrollResponse.data);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleLeaveChange = (e) => {
    setLeaveForm({
      ...leaveForm,
      [e.target.name]: e.target.value
    });
  };

  const handleApplyLeave = async (e) => {
    e.preventDefault();
    setLeaveMessage("");

    if (leaveForm.endDate < leaveForm.startDate) {
      setLeaveMessage("End date cannot be before start date.");
      return;
    }

    try {
      setSubmitting(true);

      await api.post("/api/employee/leaves", leaveForm);

      setLeaveMessage("Leave application submitted successfully!");
      setLeaveForm({
        leaveType: "Casual Leave",
        startDate: "",
        endDate: "",
        reason: ""
      });

      const response = await api.get("/api/employee/leaves");
      setLeaves(response.data);
    } catch (err) {
      setLeaveMessage(
        err.response?.data?.message || "Unable to submit leave application."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const presentDays = attendance.filter(
    item => item.status?.toLowerCase() === "present"
  ).length;

  const absentDays = attendance.filter(
    item => item.status?.toLowerCase() === "absent"
  ).length;

  const leaveDays = attendance.filter(
    item => item.status?.toLowerCase() === "leave"
  ).length;

  const totalPaid = payroll
    .filter(item => item.paymentStatus?.toLowerCase() === "paid")
    .reduce((total, item) => total + Number(item.netSalary || 0), 0);

  const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "profile", label: "My Profile", icon: User },
    { id: "attendance", label: "My Attendance", icon: CalendarCheck },
    { id: "leaves", label: "My Leave", icon: FileText },
    { id: "payroll", label: "My Payroll", icon: Wallet }
  ];

  if (loading) {
    return <div className="employee-loading">Loading your dashboard...</div>;
  }

  if (error || !employee) {
    return <div className="employee-error">{error || "Profile not found."}</div>;
  }

  return (
    <div className="employee-layout">

      <aside className={`employee-sidebar ${menuOpen ? "show-menu" : ""}`}>
        <div className="employee-brand">
          <div className="brand-icon">H</div>
          <div>
            <h2>HR Portal</h2>
            <span>Employee Workspace</span>
          </div>
        </div>

        <div className="sidebar-section-title">MENU</div>

        <nav className="employee-navigation">
          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={activeTab === item.id ? "active" : ""}
                onClick={() => {
                  setActiveTab(item.id);
                  setMenuOpen(false);
                  setLeaveMessage("");
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {employee.name?.charAt(0).toUpperCase()}
            </div>
            <div className="sidebar-user-info">
              <strong>{employee.name}</strong>
              <span>Employee</span>
            </div>
          </div>

          <button className="logout-button" onClick={onLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="employee-main">

        <header className="employee-topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={23} />
          </button>

          <div className="topbar-search">
            <Search size={18} />
            <span>Employee Workspace</span>
          </div>

          <div className="topbar-right">
            <button className="notification-button">
              <Bell size={19} />
            </button>

            <div className="topbar-profile">
              <div className="user-avatar small">
                {employee.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>{employee.name}</strong>
                <span>Employee</span>
              </div>
            </div>
          </div>
        </header>

        <div className="employee-content">

          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <>
              <div className="page-heading">
                <div>
                  <span className="page-eyebrow">EMPLOYEE PORTAL</span>
                  <h1>Welcome back, {employee.name}!</h1>
                  <p>Here's an overview of your employee workspace.</p>
                </div>

                <div className="today-date">
                  <CalendarDays size={18} />
                  {new Date().toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                  })}
                </div>
              </div>

              <div className="welcome-banner">
                <div>
                  <span>YOUR WORKSPACE</span>
                  <h2>Manage your work life in one place.</h2>
                  <p>
                    View your profile, attendance, leave applications
                    and payroll information.
                  </p>
                </div>
                <div className="banner-decoration">
                  <LayoutDashboard size={75} />
                </div>
              </div>

              <div className="section-heading">
                <div>
                  <h2>Attendance Overview</h2>
                  <p>Your recorded attendance summary</p>
                </div>
                <button
                  className="text-button"
                  onClick={() => setActiveTab("attendance")}
                >
                  View all
                </button>
              </div>

              <div className="employee-stats">
                <StatCard
                  icon={<CalendarCheck />}
                  label="Total Records"
                  value={attendance.length}
                  color="blue"
                />
                <StatCard
                  icon={<Clock3 />}
                  label="Present Days"
                  value={presentDays}
                  color="green"
                />
                <StatCard
                  icon={<CalendarDays />}
                  label="Absent Days"
                  value={absentDays}
                  color="red"
                />
                <StatCard
                  icon={<User />}
                  label="Leave Days"
                  value={leaveDays}
                  color="orange"
                />
              </div>

              <div className="section-heading">
                <div>
                  <h2>My Information</h2>
                  <p>Your employee details</p>
                </div>
                <button
                  className="text-button"
                  onClick={() => setActiveTab("profile")}
                >
                  View profile
                </button>
              </div>

              <ProfileInformation employee={employee} />
              <AttendanceTable attendance={attendance.slice(0, 5)} />
            </>
          )}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <>
              <PageHeading
                eyebrow="PERSONAL INFORMATION"
                title="My Profile"
                description="View your employee information."
              />

              <div className="profile-banner">
                <div className="profile-large-avatar">
                  {employee.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2>{employee.name}</h2>
                  <p>{employee.designation || "Employee"}</p>
                  <span>{employee.department || "Department not assigned"}</span>
                </div>
              </div>

              <ProfileInformation employee={employee} />
            </>
          )}

          {/* ATTENDANCE */}
          {activeTab === "attendance" && (
            <>
              <PageHeading
                eyebrow="ATTENDANCE MANAGEMENT"
                title="My Attendance"
                description="Check your attendance history and status."
              />

              <div className="employee-stats">
                <StatCard icon={<CalendarCheck />} label="Total Records" value={attendance.length} color="blue" />
                <StatCard icon={<Clock3 />} label="Present" value={presentDays} color="green" />
                <StatCard icon={<CalendarDays />} label="Absent" value={absentDays} color="red" />
                <StatCard icon={<User />} label="Leave" value={leaveDays} color="orange" />
              </div>

              <AttendanceTable attendance={attendance} />
            </>
          )}

          {/* LEAVE */}
          {activeTab === "leaves" && (
            <>
              <PageHeading
                eyebrow="LEAVE MANAGEMENT"
                title="My Leave"
                description="Apply for leave and track your application status."
              />

              <div className="employee-stats">
                <StatCard
                  icon={<FileText />}
                  label="Total Applications"
                  value={leaves.length}
                  color="blue"
                />
                <StatCard
                  icon={<Clock3 />}
                  label="Pending"
                  value={leaves.filter(item => item.status === "Pending").length}
                  color="orange"
                />
                <StatCard
                  icon={<CalendarCheck />}
                  label="Approved"
                  value={leaves.filter(item => item.status === "Approved").length}
                  color="green"
                />
                <StatCard
                  icon={<FileText />}
                  label="Rejected"
                  value={leaves.filter(item => item.status === "Rejected").length}
                  color="red"
                />
              </div>

              <div className="employee-form-panel">
                <div className="section-heading">
                  <div>
                    <h2>Apply for Leave</h2>
                    <p>Enter your leave details below.</p>
                  </div>
                </div>

                <form className="employee-leave-form" onSubmit={handleApplyLeave}>
                  <div className="form-field">
                    <label>Leave Type</label>
                    <select
                      name="leaveType"
                      value={leaveForm.leaveType}
                      onChange={handleLeaveChange}
                      required
                    >
                      <option>Casual Leave</option>
                      <option>Sick Leave</option>
                      <option>Annual Leave</option>
                      <option>Personal Leave</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={leaveForm.startDate}
                      onChange={handleLeaveChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label>End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={leaveForm.endDate}
                      onChange={handleLeaveChange}
                      min={leaveForm.startDate || undefined}
                      required
                    />
                  </div>

                  <div className="form-field full-width">
                    <label>Reason</label>
                    <textarea
                      name="reason"
                      rows="4"
                      placeholder="Enter your reason for leave..."
                      value={leaveForm.reason}
                      onChange={handleLeaveChange}
                      required
                    />
                  </div>

                  {leaveMessage && (
                    <p className="leave-message">{leaveMessage}</p>
                  )}

                  <button
                    type="submit"
                    className="primary-action-button"
                    disabled={submitting}
                  >
                    <Send size={17} />
                    {submitting ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              </div>

              <LeaveTable leaves={leaves} />
            </>
          )}

          {/* PAYROLL */}
          {activeTab === "payroll" && (
            <>
              <PageHeading
                eyebrow="SALARY MANAGEMENT"
                title="My Payroll"
                description="View your salary details and payment history."
              />

              <div className="employee-stats">
                <StatCard
                  icon={<Wallet />}
                  label="Total Payroll Records"
                  value={payroll.length}
                  color="blue"
                />
                <StatCard
                  icon={<Receipt />}
                  label="Total Paid"
                  value={`₹${totalPaid.toLocaleString("en-IN")}`}
                  color="green"
                />
                <StatCard
                  icon={<Clock3 />}
                  label="Pending Payments"
                  value={payroll.filter(item => item.paymentStatus?.toLowerCase() === "pending").length}
                  color="orange"
                />
              </div>

              <PayrollTable payroll={payroll} />
            </>
          )}

        </div>
      </main>
    </div>
  );
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <div>
        <span className="page-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="employee-stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <p>{label}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

function ProfileInformation({ employee }) {
  const details = [
    { icon: <User />, label: "Full Name", value: employee.name },
    { icon: <Mail />, label: "Email Address", value: employee.email },
    { icon: <Phone />, label: "Phone Number", value: employee.phone },
    { icon: <Building2 />, label: "Department", value: employee.department },
    { icon: <Briefcase />, label: "Designation", value: employee.designation },
    { icon: <CalendarDays />, label: "Joining Date", value: employee.joiningDate },
    {
      icon: <Wallet />,
      label: "Salary",
      value: employee.salary != null
        ? `₹${Number(employee.salary).toLocaleString("en-IN")}`
        : null
    }
  ];

  return (
    <div className="profile-information">
      {details.map(item => (
        <div className="profile-detail" key={item.label}>
          <div className="detail-icon">{item.icon}</div>
          <div>
            <span>{item.label}</span>
            <strong>{item.value || "Not available"}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}

function AttendanceTable({ attendance }) {
  return (
    <div className="attendance-panel">
      <div className="section-heading">
        <div>
          <h2>Attendance History</h2>
          <p>Your recorded attendance details</p>
        </div>
      </div>

      <div className="table-responsive">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Record ID</th>
              <th>Attendance Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.length > 0 ? attendance.map(item => (
              <tr key={item.id}>
                <td>#{item.id}</td>
                <td>{item.attendanceDate}</td>
                <td>
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="3" className="empty-table">
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LeaveTable({ leaves }) {
  return (
    <div className="attendance-panel">
      <div className="section-heading">
        <div>
          <h2>Leave History</h2>
          <p>Track your submitted leave applications.</p>
        </div>
      </div>

      <div className="table-responsive">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length > 0 ? leaves.map(item => (
              <tr key={item.id}>
                <td>#{item.id}</td>
                <td>{item.leaveType}</td>
                <td>{item.startDate}</td>
                <td>{item.endDate}</td>
                <td>{item.reason}</td>
                <td><StatusBadge status={item.status} /></td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" className="empty-table">
                  No leave applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PayrollTable({ payroll }) {
  return (
    <div className="attendance-panel">
      <div className="section-heading">
        <div>
          <h2>Salary History</h2>
          <p>Your monthly payroll records.</p>
        </div>
      </div>

      <div className="table-responsive">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Basic Salary</th>
              <th>Allowances</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Payment Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payroll.length > 0 ? payroll.map(item => (
              <tr key={item.id}>
                <td>{item.month}</td>
                <td>₹{Number(item.basicSalary || 0).toLocaleString("en-IN")}</td>
                <td>₹{Number(item.allowances || 0).toLocaleString("en-IN")}</td>
                <td>₹{Number(item.deductions || 0).toLocaleString("en-IN")}</td>
                <td>
                  <strong>₹{Number(item.netSalary || 0).toLocaleString("en-IN")}</strong>
                </td>
                <td>{item.paymentDate || "Not paid"}</td>
                <td><StatusBadge status={item.paymentStatus} /></td>
              </tr>
            )) : (
              <tr>
                <td colSpan="7" className="empty-table">
                  No payroll records found yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const statusClass = status?.toLowerCase() || "pending";

  return (
    <span className={`status-badge ${statusClass}`}>
      {status || "Pending"}
    </span>
  );
}

export default EmployeeDashboard;
