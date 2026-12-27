import { useNavigate } from "react-router-dom";

function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="quick-actions">

      <button
        className="quick-action primary-action"
        onClick={() => navigate("/send-money")}
      >
        <span className="quick-action-icon">
          <i className="bx bx-send"></i>
        </span>

        <span>Send Money</span>
      </button>

      <button
        className="quick-action"
        onClick={() => navigate("/add-money")}
      >
        <span className="quick-action-icon">
          <i className="bx bx-plus-circle"></i>
        </span>

        <span>Add Money</span>
      </button>

      <button
        className="quick-action"
        onClick={() => navigate("/transactions")}
      >
        <span className="quick-action-icon">
          <i className="bx bx-transfer"></i>
        </span>

        <span>Transactions</span>
      </button>

      <button
        className="quick-action"
        onClick={() => navigate("/accounts")}
      >
        <span className="quick-action-icon">
          <i className="bx bx-credit-card"></i>
        </span>

        <span>Account</span>
      </button>

    </div>
  );
}

export default QuickActions;