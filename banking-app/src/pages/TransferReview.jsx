import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function TransferReview() {
  const location = useLocation();
  const navigate = useNavigate();

  const { currentUser } =
    useAuth();

  const transfer =
    location.state;

  if (!transfer) {
    return (
      <div>
        <h1>Transfer not found</h1>

        <button
          onClick={() =>
            navigate("/send-money")
          }
        >
          Go Back
        </button>
      </div>
    );
  }

  const {
    recipient,
    amount,
  } = transfer;

  const handleConfirm = () => {
    
    const transferId =
    `TRANSFER-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 8)}`;

  navigate(
    "/transfer-processing",
    {
      state: {
        recipient,
        amount,
        transferId,
      },
    }
  );

};

  return (
    <div>

      <h1>
        Review Transfer
      </h1>

      <div>

        <p>From</p>

        <strong>
          {currentUser.name}
        </strong>

        <p>
          ••••{" "}
          {currentUser.account.accountNumber.slice(
            -4
          )}
        </p>

      </div>

      <div>

        <p>To</p>

        <strong>
          {recipient.name}
        </strong>

        <p>
          {recipient.account.accountNumber}
        </p>

        <p>
          {recipient.account.bankName}
        </p>

      </div>

      <div>

        <p>Amount</p>

        <h2>
          $
          {amount.toLocaleString(
            "en-US",
            {
              minimumFractionDigits: 2,
            }
          )}
        </h2>

      </div>

      <button
        onClick={handleConfirm}
      >
        Confirm Transfer
      </button>

      <button
        onClick={() =>
          navigate("/send-money")
        }
      >
        Cancel
      </button>

    </div>
  );
}

export default TransferReview;