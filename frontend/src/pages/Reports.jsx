
import { useEffect, useState } from "react";

import {
  Users,
  Building2,
  CalendarCheck,
  CalendarX,
  Wallet,
  FileText,
  RefreshCw,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";

import { getAllEmployees } from "../services/employeeService";
import { getAllDepartments } from "../services/departmentService";
import { getAllAttendance } from "../services/attendanceService";
import { getAllLeaves } from "../services/leaveService";
import { getAllPayroll } from "../services/payrollService";

import "./Reports.css";

function Reports() {
  const [data, setData] = useState({
    employees: [],
    departments: [],
    attendance: [],
    leaves: [],
    payroll: []
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        employees,
        departments,
        attendance,
        leaves,
        payroll
      ] = await Promise.all([
        getAllEmployees(),
        getAllDepartments(),
        getAllAttendance(),
        getAllLeaves(),
        getAllPayroll()
      ]);

      setData({
        employees,
        departments,
        attendance,
        leaves,
        payroll
      });

    } catch (err) {
      setError("Unable to load reports. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const present = data.attendance.filter(
    a => a.status === "Present"
  ).length;

  const absent = data.attendance.filter(
    a => a.status === "Absent"
  ).length;

  const halfDay = data.attendance.filter(
    a => a.status === "Half Day"
  ).length;

  const pendingLeaves = data.leaves.filter(
    l => l.status === "Pending"
  ).length;

  const approvedLeaves = data.leaves.filter(
    l => l.status === "Approved"
  ).length;

  const rejectedLeaves = data.leaves.filter(
    l => l.status === "Rejected"
  ).length;

  const totalPayroll = data.payroll.reduce(
    (total, p) => total + Number(p.netSalary || 0),
    0
  );

  const cards = [
    {
      title: "Total Employees",
      value: data.employees.length,
      icon: Users
    },
    {
      title: "Departments",
      value: data.departments.length,
      icon: Building2
    },
    {
      title: "Present Records",
      value: present,
      icon: CalendarCheck
    },
    {
      title: "Absent Records",
      value: absent,
      icon: CalendarX
    },
    {
      title: "Pending Leaves",
      value: pendingLeaves,
      icon: Clock
    },
    {
      title: "Approved Leaves",
      value: approvedLeaves,
      icon: CheckCircle
    },
    {
      title: "Payroll Records",
      value: data.payroll.length,
      icon: FileText
    },
    {
      title: "Total Payroll Expense",
      value: `₹${totalPayroll.toLocaleString("en-IN")}`,
      icon: Wallet
    }
  ];

  if (loading) {
    return (
      <div className="page-content">
        <h2>Loading Reports...</h2>
      </div>
    );
  }

  return (
    <div className="page-content reports-page">

      <div className="page-header reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Overview of your organization's HR activities.</p>
        </div>

        <button
          className="primary-btn"
          onClick={fetchReports}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh Reports
        </button>
      </div>

      {error && (
        <div className="reports-error">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="stats-grid">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={index}>
              <Icon size={24} />

              <h3>{card.title}</h3>

              <h2>{card.value}</h2>
            </div>
          );
        })}
      </div>

      {/* Department Summary */}
      <div className="employee-table-container reports-section">

        <div className="reports-section-heading">
          <h2>Employee Department Summary</h2>
          <span>{data.departments.length} Departments</span>
        </div>

        <div className="employee-table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Employee Count</th>
              </tr>
            </thead>

            <tbody>
              {data.departments.length > 0 ? (
                data.departments.map(department => {
                  const count = data.employees.filter(
                    employee =>
                      employee.department === department.name
                  ).length;

                  return (
                    <tr key={department.id}>
                      <td>{department.name}</td>
                      <td>{count}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="2">No departments available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendance and Leave Summary */}
      <div className="reports-summary-grid">

        <div className="reports-summary-card">
          <h2>Attendance Summary</h2>

          <div className="reports-summary-row">
            <span>Present</span>
            <strong className="report-green">{present}</strong>
          </div>

          <div className="reports-summary-row">
            <span>Absent</span>
            <strong className="report-red">{absent}</strong>
          </div>

          <div className="reports-summary-row">
            <span>Half Day</span>
            <strong className="report-orange">{halfDay}</strong>
          </div>

          <div className="reports-summary-row">
            <span>Total Records</span>
            <strong>{data.attendance.length}</strong>
          </div>
        </div>

        <div className="reports-summary-card">
          <h2>Leave Summary</h2>

          <div className="reports-summary-row">
            <span>Pending</span>
            <strong className="report-orange">{pendingLeaves}</strong>
          </div>

          <div className="reports-summary-row">
            <span>Approved</span>
            <strong className="report-green">{approvedLeaves}</strong>
          </div>

          <div className="reports-summary-row">
            <span>Rejected</span>
            <strong className="report-red">{rejectedLeaves}</strong>
          </div>

          <div className="reports-summary-row">
            <span>Total Requests</span>
            <strong>{data.leaves.length}</strong>
          </div>
        </div>

      </div>

      {/* Payroll Summary */}
      <div className="reports-payroll-card">
        <div>
          <h2>Payroll Summary</h2>
          <p>Total net salary recorded across all payroll entries.</p>
        </div>

        <h2>
          ₹{totalPayroll.toLocaleString("en-IN")}
        </h2>
      </div>

    </div>
  );
}

export default Reports;
