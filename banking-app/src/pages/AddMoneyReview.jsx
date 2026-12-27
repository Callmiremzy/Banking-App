import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useBank } from "../context/BankContext";

function AddMoneyReview() {

  const location = useLocation();
  const navigate = useNavigate();

  const { account } = useBank();

  const deposit =
    location.state;

  if (!deposit || !account) {

    return (
      <div className="processing-page">

        <div className="processing-card">

          <h2>
            Deposit not found
          </h2>

          <button
            onClick={() =>
              navigate(
                "/add-money"
              )
            }
          >
            Go Back
          </button>

        </div>

      </div>
    );
  }

  const newBalance =
    account.balance +
    deposit.amount;

  return (
    <div className="processing-page">

      <div className="processing-card">

        <h2>
          Review Deposit
        </h2>

        <p>
          Review the simulated
          deposit before continuing.
        </p>

        <div className="review-box">

          <div className="review-row">

            <span>
              Deposit Amount
            </span>

            <strong>
              $
              {deposit.amount.toLocaleString(
                "en-US",
                {
                  minimumFractionDigits: 2,
                }
              )}
            </strong>

          </div>

          <div className="review-row">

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

          <div className="review-row">

            <span>
              New Balance
            </span>

            <strong>
              $
              {newBalance.toLocaleString(
                "en-US",
                {
                  minimumFractionDigits: 2,
                }
              )}
            </strong>

          </div>

          <div className="review-row">

            <span>
              Source
            </span>

            <strong>
              Simulated Deposit
            </strong>

          </div>

        </div>

        <button
          className="primary-button"
          onClick={() =>
            navigate(
              "/add-money/processing",
              {
                state: deposit,
              }
            )
          }
        >
          Confirm Deposit
        </button>

        <button
          className="secondary-button"
          onClick={() =>
            navigate(
              "/add-money"
            )
          }
        >
          Cancel
        </button>

      </div>

    </div>
  );
}

export default AddMoneyReview;