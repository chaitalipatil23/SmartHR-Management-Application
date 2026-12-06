
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  Wallet,
  Settings,
  Search,
  Bell,
  TrendingUp,
  LogOut,
  Menu,
  X,
  ShieldCheck
} from "lucide-react";

import {
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  getAllEmployees,
  deleteEmployee
} from "./services/employeeService";

import AddEmployee from "./components/AddEmployee";
import EditEmployee from "./components/EditEmployee";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import SetPassword from "./pages/SetPassword";
import "./App.css";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllEmployees();
      setEmployees(data);
    } catch (err) {
      console.error("Error fetching employees:", err);
      setError("Unable to load employees. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "ADMIN") {
      fetchEmployees();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    navigate("/login");
  };

  const handleDeleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await deleteEmployee(id);
      alert("Employee deleted successfully!");
      await fetchEmployees();
    } catch (err) {
      console.error(err);
      alert("Unable to delete employee. Please try again.");
    }
  };

  const totalEmployees = employees.length;

  const totalDepartments = new Set(
    employees.map(employee => employee.department).filter(Boolean)
  ).size;

  const activeEmployees = employees.filter(
    employee => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    employee => employee.status !== "Active"
  ).length;

// Allow password setup links to open even when Admin is already logged in.
  if (location.pathname === "/set-password") {
    return <SetPassword />;
  }

  if (!user) {
    return (
        <Routes>
            <Route
                path="/login"
                element={<Login onLogin={setUser} />}
            />

            <Route
                path="/set-password"
                element={<SetPassword />}
            />

            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />
        </Routes>
    );
}

  if (user.role === "EMPLOYEE") {
    return <EmployeeDashboard onLogout={handleLogout} />;
  }

  if (user.role !== "ADMIN") {
    return <Navigate to="/login" replace />;
  }

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="dashboard admin-layout">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="logo">
          <div className="logo-icon">
            <ShieldCheck size={25} />
          </div>
          <div className="logo-text">
            <h2>SmartHR</h2>
            <span>WORKFORCE PLATFORM</span>
          </div>

          <button
            className="sidebar-close"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-divider" />

        <p className="menu-title">WORKSPACE</p>

        <nav className="sidebar-nav">

          <NavLink to="/" end onClick={closeSidebar}>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/employees" onClick={closeSidebar}>
            <Users size={19} />
            <span>Employees</span>
          </NavLink>

          <NavLink to="/departments" onClick={closeSidebar}>
            <Building2 size={19} />
            <span>Departments</span>
          </NavLink>

          <NavLink to="/attendance" onClick={closeSidebar}>
            <CalendarCheck size={19} />
            <span>Attendance</span>
          </NavLink>

          <NavLink to="/leave" onClick={closeSidebar}>
            <CalendarDays size={19} />
            <span>Leave Management</span>
          </NavLink>

          <NavLink to="/payroll" onClick={closeSidebar}>
            <Wallet size={19} />
            <span>Payroll</span>
          </NavLink>

          <NavLink to="/reports" onClick={closeSidebar}>
            <TrendingUp size={19} />
            <span>Reports & Analytics</span>
          </NavLink>

        </nav>

        <div className="sidebar-bottom">

          <p className="menu-title">PREFERENCES</p>

          <a
            href="#settings"
            onClick={e => e.preventDefault()}
            className="sidebar-settings"
          >
            <Settings size={19} />
            <span>Settings</span>
          </a>

          <div className="sidebar-divider" />

          <div className="sidebar-admin-card">
            <div className="sidebar-admin-avatar">
              {(user.email || "A").charAt(0).toUpperCase()}
            </div>
            <div className="sidebar-admin-info">
              <strong>Administrator</strong>
              <span>System Admin</span>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>

        </div>
      </aside>

      {/* Main Area */}
      <main className="main-content">

        {/* Topbar */}
        <header className="topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div className="topbar-heading">
              <h2>Admin Workspace</h2>
              <p>Manage your workforce efficiently.</p>
            </div>

          </div>

          <div className="topbar-right">

            <div className="topbar-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search employees..."
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && searchText.trim()) {
                    navigate("/employees");
                    closeSidebar();
                  }
                }}
              />
            </div>

            <div className="topbar-divider" />

            <div className="topbar-profile">
              <div className="topbar-avatar">
                {(user.email || "A").charAt(0).toUpperCase()}
              </div>

              <div className="topbar-profile-info">
                <strong>Administrator</strong>
                <span>{user.email}</span>
              </div>
            </div>

          </div>

        </header>

        {/* Page Content */}
        <section className="content">

          <Routes>

            <Route
              path="/"
              element={
                <Dashboard
                  employees={employees}
                  loading={loading}
                  error={error}
                  totalEmployees={totalEmployees}
                  totalDepartments={totalDepartments}
                  activeEmployees={activeEmployees}
                  inactiveEmployees={inactiveEmployees}
                  onRefresh={fetchEmployees}
                  onAddEmployee={() => setShowAddEmployee(true)}
                  onEditEmployee={setSelectedEmployee}
                  onDeleteEmployee={handleDeleteEmployee}
                />
              }
            />

            <Route
              path="/employees"
              element={
                <Employees
                  employees={employees.filter(employee =>
                    (employee.name || "")
                      .toLowerCase()
                      .includes(searchText.toLowerCase())
                  )}
                  loading={loading}
                  error={error}
                  onAddEmployee={() => setShowAddEmployee(true)}
                  onEditEmployee={setSelectedEmployee}
                  onDeleteEmployee={handleDeleteEmployee}
                  onRefresh={fetchEmployees}
                />
              }
            />

            <Route path="/departments" element={<Departments />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/leave" element={<Leave />} />
            <Route path="/payroll" element={<Payroll />} />
            <Route path="/reports" element={<Reports />} />

            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>

        </section>

      </main>

      {/* Add Employee Modal */}
      {showAddEmployee && (
        <AddEmployee
          onClose={() => setShowAddEmployee(false)}
          onEmployeeAdded={fetchEmployees}
        />
      )}

      {/* Edit Employee Modal */}
      {selectedEmployee && (
        <EditEmployee
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onEmployeeUpdated={fetchEmployees}
        />
      )}

    </div>
  );
}

export default App;
