import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";
import { users } from "../data/users";

import {
  processTransfer,
} from "../services/transactionService";

const BankContext = createContext();

export function BankProvider({ children }) {

  const { currentUser } = useAuth();

  const [account, setAccount] =
    useState(null);

  const [transactions, setTransactions] =
    useState([]);

  useEffect(() => {
  if (!currentUser) {
    setAccount(null);
    setTransactions([]);
    return;
  }

  const accountKey =
    `account_${currentUser.id}`;

  const transactionsKey =
    `transactions_${currentUser.id}`;

  const savedAccount =
    localStorage.getItem(accountKey);

  const savedTransactions =
    localStorage.getItem(transactionsKey);

  // Load saved account
  if (savedAccount) {
    const parsedAccount =
      JSON.parse(savedAccount);

    setAccount(parsedAccount);

  } else {
    // Only create the account the FIRST time
    const newAccount = {
      ...currentUser.account,
    };

    setAccount(newAccount);

    localStorage.setItem(
      accountKey,
      JSON.stringify(newAccount)
    );
  }

  // Load saved transactions
  if (savedTransactions) {
    setTransactions(
      JSON.parse(savedTransactions)
    );
  } else {
    setTransactions([]);
  }

}, [currentUser]);


  const updateAccount = (
    updatedAccount
  ) => {

    setAccount(updatedAccount);

    localStorage.setItem(
      `account_${currentUser.id}`,
      JSON.stringify(updatedAccount)
    );
  };


  const addTransaction = (
    transaction
  ) => {

    setTransactions((previous) => {

      const updated = [
        transaction,
        ...previous,
      ];

      localStorage.setItem(
        `transactions_${currentUser.id}`,
        JSON.stringify(updated)
      );

      return updated;
    });
  };


 const sendMoney = ({
  recipientId,
  amount,
  transferId,
}) => {

  if (!currentUser) {
    throw new Error(
      "You must be logged in."
    );
  }

  if (!account) {
    throw new Error(
      "Account is not loaded."
    );
  }

  if (!transferId) {
    throw new Error(
      "Transfer ID is required."
    );
  }

  // Prevent the same transfer from
  // being processed twice.
  const processedTransfers =
    JSON.parse(
      localStorage.getItem(
        "processed_transfers"
      ) || "[]"
    );

  if (
    processedTransfers.includes(
      transferId
    )
  ) {
    throw new Error(
      "This transfer has already been processed."
    );
  }

  const recipient =
    users.find(
      (user) =>
        user.id === recipientId
    );

  if (!recipient) {
    throw new Error(
      "Recipient not found."
    );
  }

  const sender = {
    ...currentUser,

    account: {
      ...account,
    },
  };

  const result =
    processTransfer({
      sender,
      recipient,
      amount,
    });

  // Mark transfer as processed
  const updatedProcessedTransfers = [
    ...processedTransfers,
    transferId,
  ];

  localStorage.setItem(
    "processed_transfers",
    JSON.stringify(
      updatedProcessedTransfers
    )
  );

  // Update sender
  updateAccount(
    result.updatedSender.account
  );

  // Add sender transaction
  addTransaction(
    result.senderTransaction
  );

  // Update recipient
  localStorage.setItem(
    `account_${recipient.id}`,
    JSON.stringify(
      result.updatedRecipient.account
    )
  );

  // Add recipient transaction
  const recipientTransactions =
    JSON.parse(
      localStorage.getItem(
        `transactions_${recipient.id}`
      ) || "[]"
    );

  localStorage.setItem(
    `transactions_${recipient.id}`,
    JSON.stringify([
      result.recipientTransaction,
      ...recipientTransactions,
    ])
  );

  return result.senderTransaction;
};

const addMoney = ({
  amount,
  depositId,
}) => {

  if (!currentUser) {
    throw new Error(
      "You must be logged in."
    );
  }

  if (!account) {
    throw new Error(
      "Account is not loaded."
    );
  }

  if (!depositId) {
    throw new Error(
      "Deposit ID is required."
    );
  }

  if (!amount || amount <= 0) {
    throw new Error(
      "Enter a valid amount."
    );
  }

  // Prevent duplicate deposits
  const processedDeposits =
    JSON.parse(
      localStorage.getItem(
        "processed_deposits"
      ) || "[]"
    );

  if (
    processedDeposits.includes(
      depositId
    )
  ) {
    throw new Error(
      "This deposit has already been processed."
    );
  }

  const updatedAccount = {
    ...account,
    balance:
      account.balance + amount,
  };

  const transaction = {
    id: depositId,
    type: "credit",
    amount,
    status: "successful",
    description: "Account Deposit",
    date: new Date().toISOString(),

    source: {
      name: "Simulated Deposit",
    },
  };

  const updatedDeposits = [
    ...processedDeposits,
    depositId,
  ];

  localStorage.setItem(
    "processed_deposits",
    JSON.stringify(
      updatedDeposits
    )
  );

  updateAccount(
    updatedAccount
  );

  addTransaction(
    transaction
  );

  return transaction;
};


  return (
    <BankContext.Provider
      value={{
        account,
        transactions,
        users,
        updateAccount,
        addTransaction,
        sendMoney,
        addMoney,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}


export function useBank() {
  return useContext(BankContext);
}