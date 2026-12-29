import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Settings() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const [notifications, setNotifications] = useState(false);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChangePassword = () => {
    setError("");
    setSuccess("");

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

    setSuccess("Password updated successfully.");
    setPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSignOut = () => {
    logout();
    navigate("/login");
  };

  const last4 = currentUser?.account?.accountNumber?.slice(-4) || "••••";

  return (
    <div className="settings-layout">
      <aside className="settings-side">
        <Link to="/dashboard" className="settings-brand">
          <span className="brand-badge" />
          MyBank
        </Link>

        <ol className="settings-steps">
          <li className="done">
            <span className="step-check">✓</span>
            <div>
              <strong>Welcome</strong>
              <span>You're confirmed</span>
            </div>
          </li>

          <li className="done">
            <span className="step-check">✓</span>
            <div>
              <strong>Your profile</strong>
              <span>How members see you</span>
            </div>
          </li>

          <li className="done">
            <span className="step-check">✓</span>
            <div>
              <strong>Stay in the loop</strong>
              <span>Hear when access opens</span>
            </div>
          </li>

          <li className="current">
            <span className="step-number">4</span>
            <div>
              <strong>Settings</strong>
              <span>What happens next</span>
            </div>
          </li>
        </ol>

        <div className="settings-wave" aria-hidden="true" />

        <div className="settings-plan-card">
          <div>
            <span>Plan</span>
            <strong>Starter · pre-registered</strong>
          </div>
          <div>
            <span>Status</span>
            <strong>Active</strong>
          </div>
          <div>
            <span>Account</span>
            <strong>•••• {last4}</strong>
          </div>
          <div>
            <span>Member since</span>
            <strong>1 January</strong>
          </div>
        </div>
      </aside>

      <main className="settings-main">
        <div className="settings-topbar">
          <span>Account preferences</span>
          <button className="signout-link" onClick={handleSignOut}>
            ⇥ Sign out
          </button>
        </div>

        <div className="settings-content">
          <p className="settings-eyebrow">Security centre</p>
          <h1>Your account, secured.</h1>
          <p className="settings-sub">
            Your profile is saved. Here's what happens next.
          </p>

          <div className="settings-status-card">
            <div className="status-row done">
              <span className="status-icon">✓</span>
              <div>
                <strong>Password confirmed</strong>
              </div>
            </div>

            <div className="status-row done">
              <span className="status-icon">✓</span>
              <div>
                <strong>Profile ready</strong>
              </div>
            </div>

            <div className="status-row">
              <span className="status-icon empty" />
              <div>
                <strong>Notifications are off</strong>
                <p>Turn them on so you don't miss the start</p>
              </div>
              <button
                type="button"
                className="turn-on"
                onClick={() => setNotifications(!notifications)}
              >
                {notifications ? "On" : "Turn on"}
              </button>
            </div>

            <div className="status-row">
              <span className="status-icon empty" />
              <div>
                <strong>Two-factor authentication</strong>
                <p>Add an extra layer of security to your account</p>
              </div>
            </div>
          </div>

          <div className="settings-password-card">
            <h2>Change password</h2>
            <p className="muted">
              Choose a strong password you don't use anywhere else.
            </p>

            {error && <p className="form-error">{error}</p>}
            {success && <p className="settings-success">{success}</p>}

            <div className="settings-form">
              <div>
                <label>Current Password</label>
                <input
                  type="password"
                  placeholder="Current password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div>
                <label>New Password</label>
                <input
                  type="password"
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div>
                <label>Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={handleChangePassword}
            >
              Update Password
            </button>
          </div>

          <button
            type="button"
            className="signout-button"
            onClick={handleSignOut}
          >
            ⇥ Sign out
          </button>
        </div>
      </main>
    </div>
  );
}

export default Settings;
