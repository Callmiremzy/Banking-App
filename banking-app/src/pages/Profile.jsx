import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Profile() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const [tag, setTag] = useState("");
  const [savedTag, setSavedTag] = useState("");
  const [addingTag, setAddingTag] = useState(false);

  const nameParts = (currentUser?.name || "").split(" ");
  const firstName = nameParts[0] || "—";
  const lastName = nameParts.slice(1).join(" ") || "—";

  const initials = (currentUser?.name || "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSaveTag = () => {
    const clean = tag.trim().replace(/^@/, "");
    if (!clean) return;
    setSavedTag(clean);
    setAddingTag(false);
  };

  const handleDelete = () => {
    if (
      window.confirm(
        "Are you sure you want to delete your account? This cannot be undone."
      )
    ) {
      logout();
      navigate("/login");
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header title="Profile" />

        <div className="dashboard-content profile-content">
          <div className="profile-identity">
            <div className="profile-avatar-lg">{initials}</div>
            <div>
              <h2>{currentUser?.name}</h2>
              <span className="tier-pill">
                {currentUser?.tier || "Tier 1"} ›
              </span>
            </div>
          </div>

          <div className="profile-card profile-tier-card">
            <span>Account tier</span>
            <strong>
              {currentUser?.tier || "Tier 1"} ›
            </strong>
          </div>

          <div className="profile-card">
            <div className="profile-card-head">
              <div>
                <h3>MyBank Tag</h3>
                <p className="muted">
                  Receive money from other MyBank users using your unique tag.
                </p>
              </div>

              {!addingTag && !savedTag && (
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setAddingTag(true)}
                >
                  + Add
                </button>
              )}
            </div>

            {addingTag ? (
              <div className="tag-edit-row">
                <span>@</span>
                <input
                  type="text"
                  placeholder="yourTag"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                />
                <button
                  type="button"
                  className="primary-button small"
                  onClick={handleSaveTag}
                >
                  Save
                </button>
              </div>
            ) : (
              <p className="tag-placeholder">
                @{savedTag || "yourTag"}
              </p>
            )}
          </div>

          <div className="profile-card">
            <h3>Personal Information</h3>
            <p className="muted italic">
              This information has been verified. Any updates will require
              re-verification of your identity.
            </p>

            <div className="profile-grid">
              <div className="profile-field">
                <span>First Name</span>
                <strong>{firstName}</strong>
              </div>

              <div className="profile-field">
                <span>Last Name</span>
                <strong>{lastName}</strong>
              </div>

              <div className="profile-field">
                <span>Email Address</span>
                <strong>
                  {currentUser?.email}
                  <span className="verified-dot" title="Verified">
                    ✓
                  </span>
                </strong>
              </div>

              <div className="profile-field">
                <span>Phone Number</span>
                <strong>
                  {currentUser?.phone || "—"}
                  <span className="edit-pencil" title="Edit">
                    ✎
                  </span>
                </strong>
              </div>

              <div className="profile-field">
                <span>Government-Issued ID</span>
                <strong>{currentUser?.country || "—"}</strong>
              </div>

              <div className="profile-field">
                <span>Account Number</span>
                <strong>
                  •••• {currentUser?.account?.accountNumber?.slice(-4) || "—"}
                </strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="delete-account-btn"
            onClick={handleDelete}
          >
            Delete Account
          </button>
        </div>
      </main>
    </div>
  );
}

export default Profile;
