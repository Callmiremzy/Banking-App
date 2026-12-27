import { useNavigate } from "react-router-dom";

function TransactionItem({ transaction }) {

  const navigate = useNavigate();

  const isDebit =
    transaction.type === "debit";

  const formattedAmount =
    Number(transaction.amount).toLocaleString(
      "en-US",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );

  const formattedDate =
    new Date(
      transaction.date
    ).toLocaleDateString(
      "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );

  const formattedStatus =
    transaction.status
      ?.charAt(0)
      .toUpperCase() +
    transaction.status?.slice(1);

  return (
    <div
      className="transaction-item clickable"
      onClick={() =>
        navigate(
          `/transactions/${transaction.id}`
        )
      }
    >

      {/* TRANSACTION ICON */}

      <div
        className={`transaction-icon ${
          isDebit
            ? "debit-icon"
            : "credit-icon"
        }`}
      >

        <i
          className={
            isDebit
              ? "bx bx-up-arrow-alt"
              : "bx bx-down-arrow-alt"
          }
        ></i>

      </div>

      {/* INFORMATION */}

      <div className="transaction-info">

        <strong>
          {transaction.description}
        </strong>

        <span>
          {formattedDate}
        </span>

      </div>

      {/* AMOUNT */}

      <div
        className={`transaction-amount ${
          isDebit
            ? "debit"
            : "credit"
        }`}
      >

        <strong>
          {isDebit ? "-" : "+"}$
          {formattedAmount}
        </strong>

      </div>

      {/* STATUS */}

      <div className="transaction-status">

        <span
          className={
            transaction.status ===
            "successful"
              ? "status-success"
              : ""
          }
        >
          {formattedStatus}
        </span>

      </div>

      {/* ARROW */}

      <i className="bx bx-chevron-right transaction-arrow"></i>

    </div>
  );
}

export default TransactionItem;