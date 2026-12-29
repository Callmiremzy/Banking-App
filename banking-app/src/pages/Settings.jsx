import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Settings() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      setError("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      // In a real app, we'd send this to the backend
      // For now, we'll just update the local state and show success
      setSuccess("Password updated successfully.");
      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
      // Optionally: logout() would revoke the current session
      // logout();
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <div className="page-heading">
            <p>Settings</p>
            <h2>Account Settings</h2>
          </div>

          {error && <p className="error">{error}</p>}

          {success && (
            <p className="success">Password updated successfully.</p>
          )}

          <div className="setting-card">
            <h3>Change Password</h3>
            <p>Enter your new password below.</p>

            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                placeholder="Current password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button
              className="primary-button"
              onClick={handleChangePassword}
            >
              Update Password
            </button>
          </div>

          <div className="setting-card" style={{ marginTop: "30px" }}>
            <h3>Account Information</h3>
            <p>Currently logged in as: <strong>{currentUser?.name}</strong></p>
            <p>Email: {currentUser?.email}</p>

            <button
              className="secondary-button"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
