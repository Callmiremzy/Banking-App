import { useNavigate, useParams } from "react-router-dom";

import { useBank } from "../context/BankContext";

function TransferSuccess() {
  const navigate = useNavigate();

  const { id } = useParams();

  const { transactions } = useBank();

  const transaction = transactions.find((item) => item.id === id);

  if (!transaction) {
    return (
      <div className="processing-page">
        <div className="transfer-result-card">
          <h2>Transaction not found</h2>
          <p>We couldn't find this transaction.</p>
          <button
            className="primary-button"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const formattedAmount = transaction.amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
  });

  const recipientName = transaction.recipient?.name || "Recipient";
  const recipientAccount = transaction.recipient?.accountNumber || "—";

  return (
    <div className="processing-page">
      <div className="transfer-result-card">
        <div className="transfer-result-icon">✓</div>

        <h2>Transfer Successful</h2>
        <p>Your money has been transferred successfully.</p>

        <div className="transfer-result-amount">${formattedAmount}</div>

        <div className="review-box">
          <div className="review-row">
            <span>Recipient</span>
            <strong>{recipientName}</strong>
          </div>

          <div className="review-row">
            <span>Account Number</span>
            <strong>{recipientAccount}</strong>
          </div>

          <div className="review-row">
            <span>Transaction ID</span>
            <strong>{transaction.id}</strong>
          </div>

          <div className="review-row">
            <span>Status</span>
            <strong>Successful</strong>
          </div>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

        <button
          className="secondary-button"
          onClick={() => navigate("/transactions")}
        >
          View Transactions
        </button>
      </div>
    </div>
  );
}

export default TransferSuccess;
