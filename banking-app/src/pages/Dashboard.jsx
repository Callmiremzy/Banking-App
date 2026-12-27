import { useAuth } from "../context/AuthContext";
import { useBank } from "../context/BankContext";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import BalanceCard from "../components/BalanceCard";
import QuickActions from "../components/QuickActions";
import AccountInfo from "../components/AccountInfo";
import RecentTransactions from "../components/RecentTransactions";

function Dashboard() {
  const { currentUser } = useAuth();

  const {
  account,
  transactions,
} = useBank();



const moneyIn =
  transactions
    .filter(
      (transaction) =>
        transaction.type === "credit" &&
        transaction.status === "successful"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

const moneyOut =
  transactions
    .filter(
      (transaction) =>
        transaction.type === "debit" &&
        transaction.status === "successful"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

    const totalTransactions =
  transactions.length;

const successfulTransactions =
  transactions.filter(
    (transaction) =>
      transaction.status === "successful"
  ).length;

const debitCount =
  transactions.filter(
    (transaction) =>
      transaction.type === "debit" &&
      transaction.status === "successful"
  ).length;

const creditCount =
  transactions.filter(
    (transaction) =>
      transaction.type === "credit" &&
      transaction.status === "successful"
  ).length;

  if (!currentUser || !account) {
    return <p>Loading...</p>;
  }

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <Header />

        <div className="dashboard-content">

          <section className="welcome-section">

            <p>Good morning</p>

            <h2>
              {currentUser.name}
            </h2>

          </section>

          <BalanceCard
            account={account}
          />
 <section className="activity-overview">

  <div className="section-header">

    <div>
      <p className="section-eyebrow">
        Account activity
      </p>

      <h2 className="section-title">
        Activity Overview
      </h2>
    </div>

    <span className="activity-period">
      All time
    </span>

  </div>

  <div className="activity-stats">

    <div className="activity-stat">

      <div className="activity-stat-top">
        <span>
          Total Transactions
        </span>

        <i className="bx bx-transfer-alt"></i>
      </div>

      <strong>
        {totalTransactions}
      </strong>

    </div>


    <div className="activity-stat">

      <div className="activity-stat-top">
        <span>
          Money Received
        </span>

        <i className="bx bx-down-arrow-alt"></i>
      </div>

      <strong>
        {creditCount}
      </strong>

    </div>


    <div className="activity-stat">

      <div className="activity-stat-top">
        <span>
          Money Sent
        </span>

        <i className="bx bx-up-arrow-alt"></i>
      </div>

      <strong>
        {debitCount}
      </strong>

    </div>


    <div className="activity-stat">

      <div className="activity-stat-top">
        <span>
          Successful
        </span>

        <i className="bx bx-check-circle"></i>
      </div>

      <strong>
        {successfulTransactions}
      </strong>

    </div>

  </div>

  <div className="activity-progress">

    <div className="activity-progress-header">

      <span>
        Transaction Activity
      </span>

      <strong>
        {successfulTransactions} / {totalTransactions}
      </strong>

    </div>

    <div className="activity-progress-track">

      <div
        className="activity-progress-fill"
        style={{
          width:
            totalTransactions > 0
              ? `${(
                  successfulTransactions /
                  totalTransactions
                ) * 100}%`
              : "0%",
        }}
      />

    </div>

  </div>

</section>

          <div className="money-summary">       

  <div className="money-summary-card">

    <div className="money-summary-icon money-in-icon">
      <i className="bx bx-down-arrow-alt"></i>
    </div>

    <div>
      <span>
        Money In
      </span>

      <strong className="money-in">
        +$
        {moneyIn.toLocaleString(
          "en-US",
          {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }
        )}
      </strong>
    </div>

  </div>

  <div className="money-summary-card">

    <div className="money-summary-icon money-out-icon">
      <i className="bx bx-up-arrow-alt"></i>
    </div>

    <div>
      <span>
        Money Out
      </span>

      <strong className="money-out">
        -$
        {moneyOut.toLocaleString(
          "en-US",
          {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }
        )}
      </strong>
    </div>

  </div>

</div>


          <section>

            <h2 className="section-title">
              Quick Actions
            </h2>

            <QuickActions />

          </section>

          <AccountInfo
            account={account}
          />

          <RecentTransactions
            transactions={transactions}
          />

        </div>

      </main>

    </div>
  );
}

export default Dashboard;