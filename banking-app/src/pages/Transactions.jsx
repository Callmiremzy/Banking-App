import { useState } from "react";

import { useBank } from "../context/BankContext";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TransactionItem from "../components/TransactionItem";

function Transactions() {

  const { transactions } = useBank();

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const filteredTransactions =
    transactions
      .filter((transaction) => {

        const searchText =
          search.trim().toLowerCase();

        const description =
          String(transaction.description || "")
            .toLowerCase();

        const id =
          String(transaction.id || "")
            .toLowerCase();

        const recipientName =
          String(transaction.recipient?.name || "")
            .toLowerCase();

        const senderName =
          String(transaction.sender?.name || "")
            .toLowerCase();

        const accountNumber =
          String(
            transaction.recipient?.accountNumber ||
            transaction.sender?.accountNumber ||
            ""
          ).toLowerCase();

        const matchesSearch =
          !searchText ||
          description.includes(searchText) ||
          id.includes(searchText) ||
          recipientName.includes(searchText) ||
          senderName.includes(searchText) ||
          accountNumber.includes(searchText);

        const transactionType =
          String(transaction.type || "")
            .toLowerCase();

        const transactionStatus =
          String(transaction.status || "")
            .toLowerCase();

        let matchesFilter = true;

        if (filter === "sent") {
          matchesFilter =
            transactionType === "debit";
        }

        if (filter === "received") {
          matchesFilter =
            transactionType === "credit";
        }

        if (filter === "successful") {
          matchesFilter =
            transactionStatus === "successful";
        }

        return (
          matchesSearch &&
          matchesFilter
        );
      })

      // Newest transactions first
      .sort(
        (a, b) =>
          new Date(b.date) -
          new Date(a.date)
      );

  /*
    Create a readable date label.
  */

  const getDateLabel = (date) => {

    const transactionDate =
      new Date(date);

    const today =
      new Date();

    const yesterday =
      new Date();

    yesterday.setDate(
      yesterday.getDate() - 1
    );

    const isSameDay = (
      first,
      second
    ) => {

      return (
        first.getFullYear() ===
          second.getFullYear() &&

        first.getMonth() ===
          second.getMonth() &&

        first.getDate() ===
          second.getDate()
      );
    };

    if (
      isSameDay(
        transactionDate,
        today
      )
    ) {
      return "Today";
    }

    if (
      isSameDay(
        transactionDate,
        yesterday
      )
    ) {
      return "Yesterday";
    }

    return transactionDate.toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  /*
    Group transactions by date.
  */

  const groupedTransactions =
    filteredTransactions.reduce(
      (groups, transaction) => {

        const label =
          getDateLabel(
            transaction.date
          );

        if (!groups[label]) {
          groups[label] = [];
        }

        groups[label].push(
          transaction
        );

        return groups;

      },
      {}
    );

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <Header />

        <div className="dashboard-content">

          <div className="page-heading">

            <p>
              Account activity
            </p>

            <h2>
              Transactions
            </h2>

          </div>

          {/* SEARCH + FILTER */}

          <div className="transaction-tools">

            <div className="transaction-search">

              <i className="bx bx-search"></i>

              <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
              />

              {search && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() =>
                    setSearch("")
                  }
                >
                  <i className="bx bx-x"></i>
                </button>
              )}

            </div>

            <select
              value={filter}
              onChange={(event) =>
                setFilter(
                  event.target.value
                )
              }
            >

              <option value="all">
                All Transactions
              </option>

              <option value="sent">
                Money Sent
              </option>

              <option value="received">
                Money Received
              </option>

              <option value="successful">
                Successful
              </option>

            </select>

          </div>

          {/* TRANSACTION CARD */}

          <div className="transactions-card">

            <div className="transactions-header">

              <div>

                <p className="transactions-eyebrow">
                  Account activity
                </p>

                <h3>
                  Transaction History
                </h3>

              </div>

              <span>
                {filteredTransactions.length}{" "}
                {filteredTransactions.length === 1
                  ? "transaction"
                  : "transactions"}
              </span>

            </div>

            {filteredTransactions.length === 0 ? (

              <div className="empty-transactions">

                <div className="empty-icon">
                  <i className="bx bx-search-alt"></i>
                </div>

                <h3>
                  No transactions found
                </h3>

                <p>
                  Try changing your search
                  or filter.
                </p>

                {(search || filter !== "all") && (

                  <button
                    type="button"
                    className="clear-filters-button"
                    onClick={() => {
                      setSearch("");
                      setFilter("all");
                    }}
                  >
                    Clear filters
                  </button>

                )}

              </div>

            ) : (

              <div className="transaction-groups">

                {Object.entries(
                  groupedTransactions
                ).map(
                  ([
                    dateLabel,
                    dateTransactions,
                  ]) => (

                    <section
                      className="transaction-group"
                      key={dateLabel}
                    >

                      <div className="transaction-date-heading">

                        <span>
                          {dateLabel}
                        </span>

                        <div></div>

                      </div>

                      <div className="transaction-list">

                        {dateTransactions.map(
                          (transaction) => (

                            <TransactionItem
                              key={transaction.id}
                              transaction={
                                transaction
                              }
                            />

                          )
                        )}

                      </div>

                    </section>

                  )
                )}

              </div>

            )}

          </div>

        </div>

      </main>

    </div>
  );
}

export default Transactions;