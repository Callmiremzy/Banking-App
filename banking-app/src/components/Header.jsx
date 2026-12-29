import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function Header({ title = "Dashboard" }) {
  const { currentUser } = useAuth();

  const handleToggle = () => {
    document.documentElement.classList.toggle("sidebar-collapsed");
  };

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  useEffect(() => {
    const main = document.querySelector(".main-content");
    if (!main) return;
    const handleBackdropClick = (e) => {
      if (
        document.documentElement.classList.contains("sidebar-collapsed") &&
        !e.target.closest(".sidebar") &&
        !e.target.closest(".sidebar-toggle")
      ) {
        document.documentElement.classList.remove("sidebar-collapsed");
      }
    };
    main.addEventListener("click", handleBackdropClick);
    return () => main.removeEventListener("click", handleBackdropClick);
  }, []);

  return (
    <header className="header">
      <div className="header-title">
        <h1>{title}</h1>
      </div>

      <div className="header-user">
        <div className="user-avatar header-avatar" aria-hidden="true">
          {getInitials(currentUser?.name)}
        </div>

        <div className="user-info">
          <strong>{currentUser?.name}</strong>
          <span>{currentUser?.email}</span>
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
