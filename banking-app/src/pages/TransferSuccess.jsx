import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { useBank } from "../context/BankContext";

function TransferSuccess() {
  const navigate =
    useNavigate();

  const { id } =
    useParams();

  const { transactions } =
    useBank();

  const transaction =
    transactions.find(
      (item) =>
        item.id === id
    );

  if (!transaction) {
    return (
      <div>
        <h1>
          Transaction not found
        </h1>
      </div>
    );
  }

  return (
    <div>

      <div>
        ✓
      </div>

      <h1>
        Transfer Successful
      </h1>

      <p>
        Your money has been
        transferred successfully.
      </p>

      <h2>
        $
        {transaction.amount.toLocaleString(
          "en-US",
          {
            minimumFractionDigits: 2,
          }
        )}
      </h2>

      <div>

        <p>
          Recipient
        </p>

        <strong>
          {transaction.recipient.name}
        </strong>

      </div>

      <div>

        <p>
          Account Number
        </p>

        <strong>
          {transaction.recipient.accountNumber}
        </strong>

      </div>

      <div>

        <p>
          Transaction ID
        </p>

        <strong>
          {transaction.id}
        </strong>

      </div>

      <div>

        <p>
          Status
        </p>

        <strong>
          Successful
        </strong>

      </div>

      <button
        onClick={() =>
          navigate("/dashboard")
        }
      >
        Back to Dashboard
      </button>

      <button
        onClick={() =>
          navigate("/transactions")
        }
      >
        View Transactions
      </button>

    </div>
  );
}

export default TransferSuccess;