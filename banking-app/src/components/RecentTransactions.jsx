import { useNavigate } from "react-router-dom";

function RecentTransactions({
  transactions = [],
}) {

  const navigate = useNavigate();

  const recent =
    [...transactions]
      .sort(
        (a, b) =>
          new Date(b.date) -
          new Date(a.date)
      )
      .slice(0, 5);

  return (
    <section className="recent-transactions">

      <div className="section-header">

        <div>

          <p className="section-eyebrow">
            Account Activity
          </p>

          <h2 className="section-title">
            Recent Transactions
          </h2>

        </div>

        {transactions.length > 0 && (

          <button
            type="button"
            className="view-all-button"
            onClick={() =>
              navigate("/transactions")
            }
          >
            View all
            <i className="bx bx-right-arrow-alt"></i>
          </button>

        )}

      </div>

      {recent.length === 0 ? (

        <div className="empty-transactions">

          <div className="empty-icon">
            <i className="bx bx-receipt"></i>
          </div>

          <h3>
            No transactions yet
          </h3>

          <p>
            Your account activity will
            appear here.
          </p>

        </div>

      ) : (

        <div className="transaction-list">

          {recent.map((transaction) => {

            const isCredit =
              transaction.type === "credit";

            const amount =
              Number(transaction.amount);

            const formattedDate =
              new Date(
                transaction.date
              ).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                }
              );

            return (

              <button
                type="button"
                key={transaction.id}
                className="transaction-item dashboard-transaction"
                onClick={() =>
                  navigate(
                    `/transactions/${transaction.id}`
                  )
                }
              >

                {/* ICON */}

                <div
                  className={`transaction-icon ${
                    isCredit
                      ? "credit-icon"
                      : "debit-icon"
                  }`}
                >

                  <i
                    className={
                      isCredit
                        ? "bx bx-down-arrow-alt"
                        : "bx bx-up-arrow-alt"
                    }
                  ></i>

                </div>

                {/* INFO */}

                <div className="transaction-main">

                  <strong>
                    {transaction.description}
                  </strong>

                  <span>
                    {formattedDate}
                  </span>

                </div>

                {/* AMOUNT */}

                <div className="transaction-amount">

                  <strong
                    className={
                      isCredit
                        ? "credit"
                        : "debit"
                    }
                  >
                    {isCredit
                      ? "+"
                      : "-"}
                    $
                    {amount.toLocaleString(
                      "en-US",
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )}
                  </strong>

                  <span
                    className="transaction-success"
                  >
                    {transaction.status
                      ?.charAt(0)
                      .toUpperCase() +
                      transaction.status?.slice(1)}
                  </span>

                </div>

                <i className="bx bx-chevron-right dashboard-transaction-arrow"></i>

              </button>

            );
          })}

        </div>

      )}

    </section>
  );
}

export default RecentTransactions;