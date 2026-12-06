
import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

function SetPassword() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password.length < 8) {
            setMessage("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        if (!token) {
            setMessage("Invalid password setup link.");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const response = await axios.post(
                "http://localhost:8080/api/auth/set-password",
                {
                    token,
                    password
                }
            );

            setMessage(response.data);

            setTimeout(() => navigate("/login"), 1500);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to create password. Link may have expired."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            maxWidth: "400px",
            margin: "80px auto",
            padding: "30px",
            border: "1px solid #ddd",
            borderRadius: "8px"
        }}>
            <h2>Create Your Password</h2>
            <p>Set a password for your SmartHR employee account.</p>

            <form onSubmit={handleSubmit}>
                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{ width: "100%", padding: "12px", cursor: "pointer" }}
                >
                    {loading ? "Creating..." : "Create Password"}
                </button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default SetPassword;
