import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { currentUser } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = () => {
    setCollapsed(!collapsed);
    document.documentElement.classList.toggle("sidebar-collapsed");
  };

  useEffect(() => {
    const main = document.querySelector(".main-content");
    if (!main) return;
    const handleBackdropClick = (e) => {
      if (
        document.documentElement.classList.contains("sidebar-collapsed") &&
        !e.target.closest(".sidebar") &&
        !e.target.closest(".sidebar-toggle")
      ) {
        setCollapsed(false);
        document.documentElement.classList.remove("sidebar-collapsed");
      }
    };
    main.addEventListener("click", handleBackdropClick);
    return () => main.removeEventListener("click", handleBackdropClick);
  }, []);

  return (
    <header className="header">

      <div>
        <p>Banking</p>
        <h1>Dashboard</h1>
      </div>

      <div className="header-user">

        <div className="notification">
          🔔
        </div>

        <div className="user-info">

          <strong>
            {currentUser?.name}
          </strong>

          <span>
            {currentUser?.email}
          </span>

        </div>

        <button
          type="button"
          className="sidebar-toggle"
          aria-label="Toggle sidebar"
          onClick={handleToggle}
        >
          ☰ Menu
        </button>

      </div>

    </header>
  );
}

export default Header;