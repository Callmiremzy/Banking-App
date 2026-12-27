import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useBank } from "../context/BankContext";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function AddMoney() {

  const navigate = useNavigate();

  const { account } = useBank();

  const [amount, setAmount] =
    useState("");

  const [error, setError] =
    useState("");

  if (!account) {
    return <p>Loading...</p>;
  }

  const numericAmount =
    Number(amount);

 const handleContinue = () => {
  setError("");

  const numericAmount = Number(amount);

  if (!numericAmount || numericAmount <= 0) {
    setError("Enter a valid amount.");
    return;
  }

  if (numericAmount > 100000) {
    setError("Maximum deposit is $100,000.");
    return;
  }

  const depositId =
    `DEP-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 8)}`;

  navigate("/add-money/review", {
    state: {
      amount: numericAmount,
      depositId,
    },
  });
};

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <Header />

        <div className="dashboard-content">

          <div className="page-heading">

            <p>
              Funding
            </p>

            <h2>
              Add Money
            </h2>

          </div>

          <div className="transfer-form-card">

            <div className="amount-input-group">

              <label>
                Amount
              </label>

              <div className="large-amount-input">

                <span>
                  $
                </span>

                <input
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(event) =>
                    setAmount(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>

            {error && (
              <p className="form-error">
                {error}
              </p>
            )}

            <div className="balance-preview">

              <span>
                Current Balance
              </span>

              <strong>
                $
                {account.balance.toLocaleString(
                  "en-US",
                  {
                    minimumFractionDigits: 2,
                  }
                )}
              </strong>

            </div>

            <button
              type="button"
              className="primary-button"
              onClick={
                handleContinue
              }
            >
              Continue
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AddMoney;