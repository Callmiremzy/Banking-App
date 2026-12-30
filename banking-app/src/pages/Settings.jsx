import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function Settings() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const [hideBalance, setHideBalance] = useState(() => {
    try {
      return localStorage.getItem("hideBalance") === "true";
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(toastTimer.current);
    },
    []
  );

  useEffect(() => {
    const main = document.querySelector(".st-main");
    if (!main) return;

    const handleBackdropClick = (event) => {
      if (
        document.documentElement.classList.contains("sidebar-collapsed") &&
        !event.target.closest(".sidebar") &&
        !event.target.closest(".sidebar-toggle")
      ) {
        document.documentElement.classList.remove("sidebar-collapsed");
      }
    };

    main.addEventListener("click", handleBackdropClick);
    return () => main.removeEventListener("click", handleBackdropClick);
  }, []);

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const handleToggleSidebar = () => {
    document.documentElement.classList.toggle("sidebar-collapsed");
  };

  const handleToggleHideBalance = () => {
    setHideBalance((previous) => {
      const next = !previous;
      try {
        localStorage.setItem("hideBalance", String(next));
      } catch {
        // Ignore storage errors and keep the in-memory toggle working.
      }
      return next;
    });
  };

  const handleSignOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const comingSoon = (label) => showToast(`${label} is coming soon.`);

  const userName = currentUser?.name || "Account holder";
  const userEmail = currentUser?.email || "—";
  const initials = getInitials(userName);

  return (
    <div className="app-layout st-layout">
      <Sidebar />

      <main className="main-content st-main">
        <header className="st-topbar">
          <button
            type="button"
            className="sidebar-toggle st-menu-toggle"
            aria-label="Toggle sidebar"
            onClick={handleToggleSidebar}
          >
            ☰
          </button>

          <span className="st-topbar-title">Settings</span>

          <span className="st-top-avatar" aria-label={userName}>
            {initials}
          </span>
        </header>

        <div className="st-body">
          <button
            type="button"
            className="st-profile-card"
            onClick={() => navigate("/profile")}
          >
            <span className="st-profile-avatar" aria-hidden="true">
              {initials}
            </span>

            <span className="st-profile-info">
              <strong>{userName}</strong>
              <span>{userEmail}</span>
            </span>

            <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
          </button>

          <section className="st-section">
            <h2 className="st-section-title">Security</h2>

            <div className="st-card">
              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Two-factor authentication")}
              >
                <i className="bx bx-lock-alt st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Two-factor authentication</span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Account tips")}
              >
                <i className="bx bx-shield-alt-2 st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Tips for your account</span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("External third-party transfers")}
              >
                <i className="bx bx-send st-row-icon" aria-hidden="true" />
                <span className="st-row-label">
                  External third-party transfers
                </span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <div className="st-row st-row-static">
                <i className="bx bx-hide st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Hide Balance by default</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hideBalance}
                  aria-label="Hide balance by default"
                  className={`st-toggle ${hideBalance ? "on" : ""}`}
                  onClick={handleToggleHideBalance}
                >
                  <span className="st-toggle-thumb" />
                </button>
              </div>
            </div>
          </section>

          <section className="st-section">
            <h2 className="st-section-title">Finances</h2>

            <div className="st-card">
              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Gift a card")}
              >
                <i className="bx bx-gift st-row-icon" aria-hidden="true" />
                <span className="st-row-label">
                  Gift a card
                  <span className="st-badge st-badge-new">New</span>
                </span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Cleva Points")}
              >
                <i className="bx bx-coin-stack st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Cleva Points</span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Refer & earn")}
              >
                <i className="bx bx-megaphone st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Refer &amp; earn</span>
                <span className="st-badge st-badge-referral">
                  $5 per referral
                </span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Our fees")}
              >
                <i className="bx bx-money st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Our fees</span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Transaction limits")}
              >
                <i className="bx bx-bar-chart-alt-2 st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Transaction Limits</span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>
            </div>
          </section>

          <section className="st-section">
            <h2 className="st-section-title">Others</h2>

            <div className="st-card">
              <button
                type="button"
                className="st-row"
                onClick={() => comingSoon("Legal information")}
              >
                <i className="bx bx-file st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Legal</span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="st-row st-row-danger"
                onClick={handleSignOut}
              >
                <i className="bx bx-log-out st-row-icon" aria-hidden="true" />
                <span className="st-row-label">Logout</span>
                <i className="bx bx-chevron-right st-chevron" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>

        {toast && (
          <div className="st-toast" role="status">
            {toast}
          </div>
        )}
      </main>
    </div>
  );
}

export default Settings;
