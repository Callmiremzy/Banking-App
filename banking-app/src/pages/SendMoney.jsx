import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useBank } from "../context/BankContext";

function SendMoney() {
  const navigate = useNavigate();

  const {
    account,
    users,
  } = useBank();

  const [accountNumber, setAccountNumber] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [recipient, setRecipient] =
    useState(null);

  const [error, setError] =
    useState("");

  const findRecipient = () => {
    setError("");
    setRecipient(null);

    const foundUser = users.find(
      (user) =>
        user.account.accountNumber ===
        accountNumber
    );

    if (!foundUser) {
      setError(
        "We couldn't find an account with that number."
      );

      return;
    }

    setRecipient(foundUser);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (!recipient) {
      setError(
        "Please verify the recipient first."
      );

      return;
    }

    const transferAmount =
      Number(amount);

    if (!transferAmount || transferAmount <= 0) {
      setError(
        "Please enter a valid amount."
      );

      return;
    }

    if (
      transferAmount >
      account.balance
    ) {
      setError(
        "Insufficient funds."
      );

      return;
    }

    navigate("/transfer-review", {
      state: {
        recipient,
        amount: transferAmount,
      },
    });
  };

  if (!account) {
    return <p>Loading...</p>;
  }

  return (
    <div>

      <h1>Send Money</h1>

      <p>
        Available balance: $
        {account.balance.toLocaleString(
          "en-US",
          {
            minimumFractionDigits: 2,
          }
        )}
      </p>

      <form onSubmit={handleSubmit}>

        <div>

          <label>
            Recipient Account Number
          </label>

          <input
            type="text"
            value={accountNumber}
            onChange={(event) =>
              setAccountNumber(
                event.target.value
              )
            }
            placeholder="Enter account number"
          />

          <button
            type="button"
            onClick={findRecipient}
          >
            Verify Recipient
          </button>

        </div>

        {recipient && (
          <div>

            <p>Recipient verified</p>

            <strong>
              {recipient.name}
            </strong>

            <p>
              {recipient.account.bankName}
            </p>

          </div>
        )}

        <div>

          <label>
            Amount
          </label>

          <input
            type="number"
            value={amount}
            onChange={(event) =>
              setAmount(event.target.value)
            }
            placeholder="0.00"
          />

        </div>

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <button type="submit">
          Continue
        </button>

      </form>

    </div>
  );
}

export default SendMoney;