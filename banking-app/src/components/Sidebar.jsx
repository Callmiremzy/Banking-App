import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();

  const closeDrawer = () => {
    document.documentElement.classList.remove("sidebar-collapsed");
  };

  const handleLogout = () => {
    closeDrawer();
    logout();
    window.location.href = "/login";
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>MyBank</h2>
      </div>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard" onClick={closeDrawer}>
          Dashboard
        </NavLink>

        <NavLink to="/accounts" onClick={closeDrawer}>
          Accounts
        </NavLink>

        <NavLink to="/settings" onClick={closeDrawer}>
          Settings
        </NavLink>

        <NavLink to="/profile" onClick={closeDrawer}>
          Profile
        </NavLink>

        <NavLink to="/send-money" onClick={closeDrawer}>
          Transfers
        </NavLink>

        <NavLink to="/transactions" onClick={closeDrawer}>
          Transactions
        </NavLink>

      </nav>

      <button
        className="logout-button"
        onClick={handleLogout}
      >
        Logout
      </button>

    </aside>
  );
}

export default Sidebar;
