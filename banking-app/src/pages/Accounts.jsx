import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useBank } from "../context/BankContext";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Accounts() {

  const { currentUser } = useAuth();
  const { account } = useBank();

  const navigate = useNavigate();

  const [copied, setCopied] =
    useState("");

  if (!currentUser || !account) {
    return <p>Loading...</p>;
  }

  const copyToClipboard = async (
    value,
    type
  ) => {

    try {

      await navigator.clipboard.writeText(
        value
      );

      setCopied(type);

      setTimeout(() => {
        setCopied("");
      }, 2000);

    } catch (error) {

      console.error(
        "Unable to copy:",
        error
      );

    }
  };

  const maskedAccount =
    `•••• •••• ${account.accountNumber.slice(-4)}`;

  const formattedBalance =
    Number(account.balance).toLocaleString(
      "en-US",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <Header />

        <div className="dashboard-content">

          <div className="page-heading">

            <p>
              Banking
            </p>

            <h2>
              My Accounts
            </h2>

          </div>

          {/* ACCOUNT CARD */}

          <div className="account-card">

            <div className="account-card-top">

              <div>

                <span className="account-label">
                  USD CHECKING
                </span>

                <p className="account-name">
                  {currentUser.name}
                </p>

              </div>

              <div className="account-status">
                <span className="status-dot"></span>
                Active
              </div>

            </div>

            <div className="account-balance">

              <span>
                Available Balance
              </span>

              <h1>
                ${formattedBalance}
              </h1>

            </div>

            {/* ACCOUNT NUMBER */}

            <div className="account-number-row">

              <div>

                <span>
                  Account Number
                </span>

                <strong>
                  {maskedAccount}
                </strong>

              </div>

              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    account.accountNumber,
                    "account"
                  )
                }
              >
                <i className="bx bx-copy"></i>

                {copied === "account"
                  ? "Copied"
                  : "Copy"}
              </button>

            </div>

            {/* ROUTING NUMBER */}

            <div className="account-number-row">

              <div>

                <span>
                  Routing Number
                </span>

                <strong>
                  {account.routingNumber}
                </strong>

              </div>

              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    account.routingNumber,
                    "routing"
                  )
                }
              >
                <i className="bx bx-copy"></i>

                {copied === "routing"
                  ? "Copied"
                  : "Copy"}
              </button>

            </div>

          </div>

          {/* QUICK ACTIONS */}

          <div className="account-actions">

            <button
              type="button"
              onClick={() =>
                navigate("/send-money")
              }
            >
              <span className="account-action-icon">
                <i className="bx bx-send"></i>
              </span>

              <span>
                Send Money
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/add-money")
              }
            >
              <span className="account-action-icon">
                <i className="bx bx-plus-circle"></i>
              </span>

              <span>
                Add Money
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/transactions")
              }
            >
              <span className="account-action-icon">
                <i className="bx bx-transfer"></i>
              </span>

              <span>
                Transactions
              </span>
            </button>

          </div>

          {/* ACCOUNT DETAILS */}

          <div className="account-details-card">

            <div className="account-details-heading">

              <div>

                <p>
                  Account Information
                </p>

                <h3>
                  Account Details
                </h3>

              </div>

              <i className="bx bx-credit-card"></i>

            </div>

            <div className="details-grid">

              <div className="detail-item">

                <span>
                  Account Holder
                </span>

                <strong>
                  {currentUser.name}
                </strong>

              </div>

              <div className="detail-item">

                <span>
                  Account Type
                </span>

                <strong>
                  Checking
                </strong>

              </div>

              <div className="detail-item">

                <span>
                  Currency
                </span>

                <strong>
                  USD
                </strong>

              </div>

              <div className="detail-item">

                <span>
                  Status
                </span>

                <strong className="active-text">
                  Active
                </strong>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Accounts;