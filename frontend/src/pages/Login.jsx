
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Users,
  Eye,
  EyeOff,
  ShieldCheck
} from "lucide-react";

import { loginUser } from "../services/authService";
import "./Login.css";

function Login({ onLogin }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(form);

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          email: data.email,
          role: data.role,
          employeeId: data.employeeId
        })
      );

      onLogin({
        email: data.email,
        role: data.role,
        employeeId: data.employeeId
      });

      if (data.role === "ADMIN") {
        navigate("/");
      } else if (data.role === "EMPLOYEE") {
        navigate("/employee-dashboard");
      } else {
        setError("Invalid user role.");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* Left Branding Section */}
        <div className="login-brand">

          <div className="brand-logo">
            <Users size={30} />
          </div>

          <h1>SmartHR</h1>

          <h2>Manage Your Workforce Smarter.</h2>

          <p>
            A simple and efficient platform to manage employees,
            attendance, leaves and payroll in one place.
          </p>

          <div className="brand-features">
            <div>
              <ShieldCheck size={19} />
              <span>Secure Login</span>
            </div>

            <div>
              <Users size={19} />
              <span>Employee Management</span>
            </div>
          </div>

          <div className="brand-bottom">
            Smart Employee Management System
          </div>

        </div>

        {/* Right Login Section */}
        <div className="login-form-section">

          <div className="login-heading">
            <h2>Welcome Back!</h2>
            <p>Please sign in to access your account.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-field">
              <label>Email Address</label>

              <div className="login-input">
                <Mail size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label>Password</label>

              <div className="login-input">
                <LockKeyhole size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <div className="login-security">
            <ShieldCheck size={16} />
            <span>Secure access for Admin and Employees</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
