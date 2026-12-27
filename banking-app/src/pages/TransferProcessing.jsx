import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useBank } from "../context/BankContext";

function TransferProcessing() {
  const hasProcessed = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { sendMoney } = useBank();

  const transfer = location.state;

  const [step, setStep] =
    useState(1);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (hasProcessed.current) {
        return;
     }
       hasProcessed.current = true;

    if (!transfer) {
      navigate("/send-money");
      return;
    }

    let transaction;

    const processTransaction =
      async () => {

        try {

          // Step 1
          setStep(1);

          await new Promise(
            (resolve) =>
              setTimeout(resolve, 1000)
          );

          // Step 2
          setStep(2);

          await new Promise(
            (resolve) =>
              setTimeout(resolve, 1200)
          );

          // Step 3
          setStep(3);

          await new Promise(
            (resolve) =>
              setTimeout(resolve, 1200)
          );

          // Actually process transfer
          transaction =
            sendMoney({
              recipientId:
                transfer.recipient.id,

              amount:
                transfer.amount,

                transferId:
                  transfer.transferId,
            });

          // Step 4
          setStep(4);

          await new Promise(
            (resolve) =>
              setTimeout(resolve, 1000)
          );

          navigate(
            `/transfer-success/${transaction.id}`
          );

        } catch (error) {

          setError(
            error.message
          );

        }
      };

    processTransaction();

  }, []);

  if (!transfer) {
    return null;
  }

  const steps = [
    "Verifying recipient",
    "Checking account",
    "Processing transfer",
    "Transfer completed",
  ];

  return (
    <div className="processing-page">

      <div className="processing-card">

        {error ? (

          <>
            <div className="processing-error">
              !
            </div>

            <h2>
              Transfer Failed
            </h2>

            <p>
              {error}
            </p>

            <button
              onClick={() =>
                navigate(
                  "/send-money"
                )
              }
            >
              Try Again
            </button>
          </>

        ) : (

          <>
            <div className="processing-spinner">
              <div />
            </div>

            <h2>
              Processing Transfer
            </h2>

            <p>
              Please don't close
              this page.
            </p>

            <div className="processing-steps">

              {steps.map(
                (item, index) => {

                  const stepNumber =
                    index + 1;

                  const completed =
                    step >
                    stepNumber;

                  const active =
                    step ===
                    stepNumber;

                  return (
                    <div
                      className={`processing-step ${
                        completed
                          ? "completed"
                          : ""
                      } ${
                        active
                          ? "active"
                          : ""
                      }`}
                      key={item}
                    >

                      <div className="step-circle">

                        {completed
                          ? "✓"
                          : stepNumber}

                      </div>

                      <span>
                        {item}
                      </span>

                    </div>
                  );

                }
              )}

            </div>

            <div className="processing-amount">

              <span>
                Transfer amount
              </span>

              <strong>
                $
                {transfer.amount.toLocaleString(
                  "en-US",
                  {
                    minimumFractionDigits: 2,
                  }
                )}
              </strong>

            </div>

          </>
        )}

      </div>

    </div>
  );
}

export default TransferProcessing;