import {
  useParams,
  useNavigate,
} from "react-router-dom";

import { useBank } from "../context/BankContext";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function TransactionDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const {
    transactions,
  } = useBank();

  const transaction =
    transactions.find(
      (item) => item.id === id
    );

  if (!transaction) {

    return (
      <div className="app-layout">

        <Sidebar />

        <main className="main-content">

          <Header />

          <div className="dashboard-content">

            <div className="transaction-not-found">

              <h2>
                Transaction not found
              </h2>

              <p>
                We couldn't find this
                transaction.
              </p>

              <button
                className="primary-button"
                onClick={() =>
                  navigate(
                    "/transactions"
                  )
                }
              >
                Back to Transactions
              </button>

            </div>

          </div>

        </main>

      </div>
    );
  }

  const isCredit =
    transaction.type === "credit";

  const amount =
    transaction.amount.toLocaleString(
      "en-US",
      {
        minimumFractionDigits: 2,
      }
    );

  const transactionDate =
    new Date(
      transaction.date
    );

  const formattedDate =
    transactionDate.toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    );

  const formattedTime =
    transactionDate.toLocaleTimeString(
      "en-US",
      {
        hour: "numeric",
        minute: "2-digit",
      }
    );

  const recipientName =
    transaction.recipient?.name ||
    transaction.sender?.name;

  const recipientAccount =
    transaction.recipient?.accountNumber ||
    transaction.sender?.accountNumber;

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <Header />

        <div className="dashboard-content">

          <button
            className="back-button"
            onClick={() =>
              navigate(
                "/transactions"
              )
            }
          >
            ← Back to Transactions
          </button>

          <div className="page-heading">

            <p>
              Account Activity
            </p>

            <h2>
              Transaction Details
            </h2>

          </div>

          <div className="transaction-detail-card">

            <div
              className={`transaction-result-icon ${
                isCredit
                  ? "credit-result"
                  : "debit-result"
              }`}
            >
              {isCredit
                ? "↓"
                : "↑"}
            </div>

            <div className="transaction-result">

              <span>
                {isCredit
                  ? "Money Received"
                  : "Money Sent"}
              </span>

              <h1
                className={
                  isCredit
                    ? "credit"
                    : "debit"
                }
              >
                {isCredit
                  ? "+"
                  : "-"}
                ${amount}
              </h1>

              <div className="success-badge">
                ✓ Successful
              </div>

            </div>

            <div className="transaction-details-list">

              <div className="detail-row">

                <span>
                  Transaction ID
                </span>

                <strong>
                  {transaction.id}
                </strong>

              </div>

              <div className="detail-row">

                <span>
                  Date
                </span>

                <strong>
                  {formattedDate}
                </strong>

              </div>

              <div className="detail-row">

                <span>
                  Time
                </span>

                <strong>
                  {formattedTime}
                </strong>

              </div>

              <div className="detail-row">

                <span>
                  Status
                </span>

                <strong className="success-text">
                  {transaction.status}
                </strong>

              </div>

              <div className="detail-row">

                <span>
                  Type
                </span>

                <strong>
                  {isCredit
                    ? "Credit"
                    : "Debit"}
                </strong>

              </div>

              <div className="detail-row">

                <span>
                  Description
                </span>

                <strong>
                  {transaction.description}
                </strong>

              </div>

              {recipientName && (
                <div className="detail-row">

                  <span>
                    {isCredit
                      ? "From"
                      : "Recipient"}
                  </span>

                  <strong>
                    {recipientName}
                  </strong>

                </div>
              )}

              {recipientAccount && (
                <div className="detail-row">

                  <span>
                    Account Number
                  </span>

                  <strong>
                    ••••{" "}
                    {recipientAccount.slice(
                      -4
                    )}
                  </strong>

                </div>
              )}

              <div className="detail-row">

                <span>
                  Account
                </span>

                <strong>
                  USD Checking
                </strong>

              </div>

            </div>

            <button
              className="secondary-button"
              onClick={() =>
                navigate(
                  "/transactions"
                )
              }
            >
              Done
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}

export default TransactionDetails;