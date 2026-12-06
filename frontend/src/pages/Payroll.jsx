
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  RefreshCw,
  Trash2,
  CheckCircle,
  Wallet,
  Clock,
  IndianRupee,
  Search,
  CalendarDays
} from "lucide-react";

import {
  getAllPayroll,
  addPayroll,
  updatePayroll,
  deletePayroll
} from "../services/payrollService";

import { getAllEmployees } from "../services/employeeService";

import "./Payroll.css";

function Payroll() {
  const [payrolls, setPayrolls] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const initialForm = {
    employeeId: "",
    basicSalary: "",
    allowances: "0",
    deductions: "0",
    month: new Date().toISOString().slice(0, 7),
    paymentDate: "",
    paymentStatus: "Pending"
  };

  const [form, setForm] = useState(initialForm);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [payrollData, employeeData] = await Promise.all([
        getAllPayroll(),
        getAllEmployees()
      ]);

      setPayrolls(payrollData);
      setEmployees(employeeData);
    } catch (error) {
      alert("Unable to load payroll records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;

  const netSalary =
    Number(form.basicSalary || 0) +
    Number(form.allowances || 0) -
    Number(form.deductions || 0);

  const totalPayroll = payrolls.reduce(
    (total, item) => total + Number(item.netSalary || 0),
    0
  );

  const paidPayroll = payrolls
    .filter(item => item.paymentStatus === "Paid")
    .reduce((total, item) => total + Number(item.netSalary || 0), 0);

  const pendingPayroll = payrolls
    .filter(item => item.paymentStatus !== "Paid")
    .reduce((total, item) => total + Number(item.netSalary || 0), 0);

  const filteredPayrolls = useMemo(() => {
    return payrolls.filter(payroll => {
      const employee = employees.find(
        emp => emp.id === payroll.employeeId
      );

      const employeeName = employee?.name || "Unknown";

      const matchesSearch =
        employeeName.toLowerCase().includes(search.toLowerCase()) ||
        String(payroll.month || "").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        payroll.paymentStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [payrolls, employees, search, statusFilter]);

  const handleEmployeeChange = (employeeId) => {
    const selected = employees.find(
      emp => emp.id === Number(employeeId)
    );

    setForm({
      ...form,
      employeeId,
      basicSalary: selected?.salary ?? ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (netSalary < 0) {
      alert("Deductions cannot be greater than the total salary.");
      return;
    }

    const duplicate = payrolls.some(
      item =>
        item.employeeId === Number(form.employeeId) &&
        item.month === form.month
    );

    if (duplicate) {
      alert("Payroll already exists for this employee and month.");
      return;
    }

    try {
      setSaving(true);

      await addPayroll({
        ...form,
        employeeId: Number(form.employeeId),
        basicSalary: Number(form.basicSalary),
        allowances: Number(form.allowances || 0),
        deductions: Number(form.deductions || 0),
        netSalary,
        paymentDate: form.paymentDate || null
      });

      alert("Payroll created successfully!");

      setForm(initialForm);
      await fetchData();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to create payroll."
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePayment = async (payroll) => {
    if (!window.confirm("Mark this payroll as Paid?")) return;

    try {
      setUpdatingId(payroll.id);

      await updatePayroll(payroll.id, {
        ...payroll,
        paymentStatus: "Paid",
        paymentDate: new Date().toISOString().split("T")[0]
      });

      await fetchData();
    } catch (error) {
      alert("Unable to update payment status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this payroll record?")) return;

    try {
      await deletePayroll(id);
      await fetchData();
    } catch (error) {
      alert("Unable to delete payroll.");
    }
  };

  return (
    <div className="page-content payroll-page">

      {/* Header */}
      <div className="page-header payroll-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage employee salaries, payroll records and payments.</p>
        </div>

        <button
          className="primary-btn"
          onClick={fetchData}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="payroll-summary-grid">

        <div className="payroll-summary-card">
          <div className="payroll-summary-icon total-icon">
            <Wallet size={22} />
          </div>
          <div>
            <p>Total Payroll</p>
            <h2>{formatCurrency(totalPayroll)}</h2>
            <span>All payroll records</span>
          </div>
        </div>

        <div className="payroll-summary-card">
          <div className="payroll-summary-icon paid-icon">
            <CheckCircle size={22} />
          </div>
          <div>
            <p>Paid Amount</p>
            <h2>{formatCurrency(paidPayroll)}</h2>
            <span>
              {payrolls.filter(p => p.paymentStatus === "Paid").length} paid records
            </span>
          </div>
        </div>

        <div className="payroll-summary-card">
          <div className="payroll-summary-icon pending-icon">
            <Clock size={22} />
          </div>
          <div>
            <p>Pending Amount</p>
            <h2>{formatCurrency(pendingPayroll)}</h2>
            <span>
              {payrolls.filter(p => p.paymentStatus !== "Paid").length} pending records
            </span>
          </div>
        </div>

        <div className="payroll-summary-card">
          <div className="payroll-summary-icon records-icon">
            <IndianRupee size={22} />
          </div>
          <div>
            <p>Payroll Records</p>
            <h2>{payrolls.length}</h2>
            <span>Total generated records</span>
          </div>
        </div>

      </div>

      {/* Create Payroll */}
      <div className="payroll-form-card">
        <div className="payroll-section-heading">
          <div>
            <h2>Create Employee Payroll</h2>
            <p>Generate a monthly salary record for an employee.</p>
          </div>
          <div className="payroll-heading-icon">
            <Plus size={21} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="payroll-form">

          <div className="payroll-form-grid">

            <div className="payroll-field">
              <label>Employee</label>
              <select
                value={form.employeeId}
                onChange={e => handleEmployeeChange(e.target.value)}
                required
              >
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="payroll-field">
              <label>Basic Salary (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.basicSalary}
                onChange={e =>
                  setForm({ ...form, basicSalary: e.target.value })
                }
                placeholder="Enter basic salary"
                required
              />
            </div>

            <div className="payroll-field">
              <label>Allowances (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.allowances}
                onChange={e =>
                  setForm({ ...form, allowances: e.target.value })
                }
              />
            </div>

            <div className="payroll-field">
              <label>Deductions (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.deductions}
                onChange={e =>
                  setForm({ ...form, deductions: e.target.value })
                }
              />
            </div>

            <div className="payroll-field">
              <label>Payroll Month</label>
              <input
                type="month"
                value={form.month}
                onChange={e =>
                  setForm({ ...form, month: e.target.value })
                }
                required
              />
            </div>

            <div className="payroll-field">
              <label>Payment Date (Optional)</label>
              <input
                type="date"
                value={form.paymentDate}
                onChange={e =>
                  setForm({ ...form, paymentDate: e.target.value })
                }
              />
            </div>

          </div>

          {/* Salary Calculation */}
          <div className="payroll-calculation">
            <div>
              <span>Basic Salary</span>
              <strong>{formatCurrency(form.basicSalary)}</strong>
            </div>

            <div>
              <span>Allowances</span>
              <strong className="payroll-positive">
                + {formatCurrency(form.allowances)}
              </strong>
            </div>

            <div>
              <span>Deductions</span>
              <strong className="payroll-negative">
                - {formatCurrency(form.deductions)}
              </strong>
            </div>

            <div className="payroll-net-total">
              <span>Net Salary</span>
              <strong>{formatCurrency(netSalary)}</strong>
            </div>
          </div>

          <div className="payroll-form-footer">
            <p>
              <CalendarDays size={15} />
              New payroll records are created with Pending payment status.
            </p>

            <button
              type="submit"
              className="primary-btn"
              disabled={saving || employees.length === 0}
            >
              <Plus size={17} />
              {saving ? "Creating..." : "Create Payroll"}
            </button>
          </div>

        </form>
      </div>

      {/* Payroll Records */}
      <div className="payroll-records-card">

        <div className="payroll-section-heading payroll-records-heading">
          <div>
            <h2>Payroll Records</h2>
            <p>View and manage employee salary payments.</p>
          </div>
        </div>

        <div className="payroll-toolbar">

          <div className="payroll-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee or month..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            className="payroll-filter"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="All">All Payments</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>

        </div>

        {loading ? (
          <div className="payroll-empty-state">
            <RefreshCw className="payroll-loading-icon" size={25} />
            <p>Loading payroll records...</p>
          </div>
        ) : (
          <div className="payroll-table-wrapper">
            <table className="payroll-table">
              <thead>
                <tr>
                  <th>Payroll ID</th>
                  <th>Employee</th>
                  <th>Month</th>
                  <th>Basic Salary</th>
                  <th>Net Salary</th>
                  <th>Payment Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayrolls.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="payroll-no-records">
                      No payroll records found.
                    </td>
                  </tr>
                ) : (
                  filteredPayrolls.map(payroll => {
                    const employee = employees.find(
                      emp => emp.id === payroll.employeeId
                    );

                    return (
                      <tr key={payroll.id}>
                        <td className="payroll-id">#{payroll.id}</td>

                        <td>
                          <div className="payroll-employee-name">
                            <div className="payroll-avatar">
                              {(employee?.name || "U").charAt(0).toUpperCase()}
                            </div>
                            <span>{employee?.name || "Unknown Employee"}</span>
                          </div>
                        </td>

                        <td>{payroll.month}</td>

                        <td>{formatCurrency(payroll.basicSalary)}</td>

                        <td className="payroll-net-cell">
                          {formatCurrency(payroll.netSalary)}
                        </td>

                        <td>{payroll.paymentDate || "—"}</td>

                        <td>
                          <span
                            className={`payroll-status ${
                              payroll.paymentStatus === "Paid"
                                ? "status-paid"
                                : "status-pending"
                            }`}
                          >
                            {payroll.paymentStatus || "Pending"}
                          </span>
                        </td>

                        <td>
                          <div className="payroll-action-buttons">
                            {payroll.paymentStatus !== "Paid" && (
                              <button
                                className="payroll-paid-button"
                                onClick={() => handlePayment(payroll)}
                                disabled={updatingId === payroll.id}
                                title="Mark as paid"
                              >
                                <CheckCircle size={15} />
                                {updatingId === payroll.id ? "Updating..." : "Mark Paid"}
                              </button>
                            )}

                            <button
                              className="payroll-delete-button"
                              onClick={() => handleDelete(payroll.id)}
                              title="Delete payroll"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="payroll-table-footer">
          Showing {filteredPayrolls.length} of {payrolls.length} payroll records
        </div>

      </div>
    </div>
  );
}

export default Payroll;
