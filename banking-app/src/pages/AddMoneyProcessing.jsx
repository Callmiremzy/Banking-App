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

function AddMoneyProcessing() {

  const location = useLocation();
  const navigate = useNavigate();

  const { addMoney } = useBank();

  const deposit =
    location.state;

  const hasProcessed =
    useRef(false);

  const [step, setStep] =
    useState(1);

  const [error, setError] =
    useState("");

  useEffect(() => {

    if (hasProcessed.current) {
      return;
    }

    hasProcessed.current = true;

    if (!deposit) {
      navigate("/add-money");
      return;
    }

    const processDeposit =
      async () => {

        try {

          setStep(1);

          await new Promise(
            (resolve) =>
              setTimeout(
                resolve,
                1000
              )
          );

          setStep(2);

          await new Promise(
            (resolve) =>
              setTimeout(
                resolve,
                1200
              )
          );

          setStep(3);

          await new Promise(
            (resolve) =>
              setTimeout(
                resolve,
                1200
              )
          );

          const transaction =
            addMoney({
              amount:
                deposit.amount,

              depositId:
                deposit.depositId,
            });

          setStep(4);

          await new Promise(
            (resolve) =>
              setTimeout(
                resolve,
                1000
              )
          );

          navigate(
            `/transactions/${transaction.id}`
          );

        } catch (error) {

          setError(
            error.message
          );

        }

      };

    processDeposit();

  }, []);

  return (
    <div className="processing-page">

      <div className="processing-card">

        {error ? (

          <>
            <div className="processing-error">
              !
            </div>

            <h2>
              Deposit Failed
            </h2>

            <p>
              {error}
            </p>

            <button
              onClick={() =>
                navigate(
                  "/add-money"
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
              Processing Deposit
            </h2>

            <p>
              Please don't close
              this page.
            </p>

            <div className="processing-steps">

              {[
                "Verifying deposit",
                "Checking account",
                "Adding funds",
                "Deposit completed",
              ].map(
                (item, index) => {

                  const number =
                    index + 1;

                  const completed =
                    step > number;

                  const active =
                    step === number;

                  return (
                    <div
                      key={item}
                      className={`processing-step ${
                        completed
                          ? "completed"
                          : ""
                      } ${
                        active
                          ? "active"
                          : ""
                      }`}
                    >

                      <div className="step-circle">

                        {completed
                          ? "✓"
                          : number}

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
                Deposit amount
              </span>

              <strong>
                $
                {deposit?.amount?.toLocaleString(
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

export default AddMoneyProcessing;