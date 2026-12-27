function BalanceCard({ account }) {
  const balance = Number(account?.balance || 0);

  return (
    <section className="balance-card">

      <div className="balance-card-top">

        <div>
          <span className="account-label">
            USD CHECKING
          </span>

          <p className="balance-label">
            Available Balance
          </p>
        </div>

        <div className="account-card-mark">
          USD
        </div>

      </div>

      <h1 className="dashboard-balance">
        ${balance.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </h1>

      <div className="balance-card-bottom">

        <div>
          <span>Account</span>
          <strong>
            •••• {account.accountNumber?.slice(-4)}
          </strong>
        </div>

        <div>
          <span>Currency</span>
          <strong>USD</strong>
        </div>

      </div>

    </section>
  );
}

export default BalanceCard;