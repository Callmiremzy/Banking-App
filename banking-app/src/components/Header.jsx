import { useAuth } from "../context/AuthContext";

function Header() {
  const { currentUser } = useAuth();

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

      </div>

    </header>
  );
}

export default Header;