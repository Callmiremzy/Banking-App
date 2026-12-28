import { useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function TransferReview() {
  const location = useLocation();
  const navigate = useNavigate();

  const { currentUser } = useAuth();

  const transfer = location.state;

  if (!transfer) {
    return (
      <div className="processing-page">
        <div className="processing-card">
          <h2>Transfer not found</h2>
          <p>We couldn't find the transfer you were trying to review.</p>
          <button
            className="primary-button"
            onClick={() => navigate("/send-money")}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return null;
  }

  const { recipient, amount } = transfer;

  const handleConfirm = () => {
    const transferId = `TRANSFER-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 8)}`;

    navigate("/transfer-processing", {
      state: { recipient, amount, transferId },
    });
  };

  const formattedAmount = amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
  });

  const last4 = currentUser.account.accountNumber.slice(-4);

  return (
    <div className="processing-page">
      <div className="processing-card">
        <h2>Review Transfer</h2>
        <p>Please confirm the transfer details before continuing.</p>

        <div className="review-box">
          <div className="review-row">
            <span>From</span>
            <strong>{currentUser.name}</strong>
          </div>

          <div className="review-row">
            <span>Account</span>
            <strong>•••• {last4}</strong>
          </div>

          <div className="review-row">
            <span>To</span>
            <strong>{recipient.name}</strong>
          </div>

          <div className="review-row">
            <span>Account Number</span>
            <strong>{recipient.account.accountNumber}</strong>
          </div>

          <div className="review-row">
            <span>Bank</span>
            <strong>{recipient.account.bankName}</strong>
          </div>

          <div className="review-row">
            <span>Amount</span>
            <strong>${formattedAmount}</strong>
          </div>
        </div>

        <button className="primary-button" onClick={handleConfirm}>
          Confirm Transfer
        </button>

        <button
          className="secondary-button"
          onClick={() => navigate("/send-money")}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default TransferReview;
