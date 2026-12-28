import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useBank } from "../context/BankContext";
import { useAuth } from "../context/AuthContext";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function SendMoney() {
  const navigate = useNavigate();

  const { account, users } = useBank();
  const { currentUser } = useAuth();

  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState(null);
  const [error, setError] = useState("");

  const findRecipient = () => {
    setError("");
    setRecipient(null);

    const foundUser = users.find(
      (user) => user.account.accountNumber === accountNumber.trim()
    );

    if (!foundUser) {
      setError("We couldn't find an account with that number.");
      return;
    }

    if (foundUser.id === currentUser?.id) {
      setError("You cannot transfer money to your own account.");
      return;
    }

    setRecipient(foundUser);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (!recipient) {
      setError("Please verify the recipient first.");
      return;
    }

    const transferAmount = Number(amount);

    if (!transferAmount || transferAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (transferAmount > account.balance) {
      setError("Insufficient funds.");
      return;
    }

    navigate("/transfer-review", {
      state: { recipient, amount: transferAmount },
    });
  };

  if (!account) {
    return <p>Loading...</p>;
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <div className="page-heading">
            <p>Transfers</p>
            <h2>Send Money</h2>
          </div>

          <div className="transfer-form-card">
            <form onSubmit={handleSubmit}>
              <div className="amount-input-group">
                <label>Recipient Account Number</label>

                <div className="large-amount-input">
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(event) => {
                      const numbersOnly = event.target.value.replace(/[^0-9]/g, '');
                      setAccountNumber(numbersOnly);
                      setRecipient(null);
                      setError("");
                    }}
                    placeholder="Enter account number"
                  />
                </div>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={findRecipient}
                >
                  Verify Recipient
                </button>
              </div>

              {recipient && (
                <div className="verified-recipient">
                  <span>Recipient verified</span>
                  <strong>{recipient.name}</strong>
                  <p>{recipient.account.bankName}</p>
                </div>
              )}

              <div className="amount-input-group">
                <label>Amount</label>

                <div className="large-amount-input">
                  <span>$</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>

              {error && <p className="form-error">{error}</p>}

              <div className="balance-preview">
                <span>Available Balance</span>
                <strong>
                  $
                  {account.balance.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </strong>
              </div>

              <button type="submit" className="primary-button">
                Continue
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default SendMoney;
