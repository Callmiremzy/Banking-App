import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Profile() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch user data on mount
  useEffect(() => {
    // currentUser is already populated from AuthContext
  }, []);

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
    // In a real app, send to backend; for demo, just success
    setSuccess("Password updated successfully.");
    setNewPassword("");
    setConfirmPassword("");
    setError("");
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <div className="page-heading">
            <p>Profile</p>
            <h2>My Profile</h2>
          </div>

          {error && <p className="error">{error}</p>}

          {success && <p className="success">{success}</p>}

          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              </div>
              <div>
                <h2>{currentUser?.name}</h2>
                <p>{currentUser?.email}</p>
              </div>
            </div>

            <div className="profile-info">
              <div className="info-row">
                <span>Account Number</span>
                <span>•••• {currentUser?.account?.accountNumber?.slice(-4) || "—"}</span>
              </div>
              <div className="info-row">
                <span>Account Type</span>
                <span>{currentUser?.account?.accountType || "—"}</span>
              </div>
              <div className="info-row">
                <span>Currency</span>
                <span>{currentUser?.account?.currency || "—"}</span>
              </div>
              <div className="info-row">
                <span>Status</span>
                <span>{currentUser?.account?.status || "—"}</span>
              </div>
            </div>

            {editing && (
              <div className="profile-edit">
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
                <button className="primary-button" onClick={handleChangePassword}>
                  Update Password
                </button>
                <button
                  className="secondary-button"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            )}

            {success && <p className="success">{success}</p>}
          </div>

          <button
            className="secondary-button"
            onClick={() => navigate("/login")}
          >
            Logout
          </button>
        </div>
      </main>
    </div>
  );
}

export default Profile;
