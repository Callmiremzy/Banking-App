export function processTransfer({
  sender,
  recipient,
  amount,
}) {
  if (!sender) {
    throw new Error("Sender account not found.");
  }

  if (!recipient) {
    throw new Error("Recipient account not found.");
  }

  if (!amount || amount <= 0) {
    throw new Error("Invalid transfer amount.");
  }

  if (sender.id === recipient.id) {
    throw new Error(
      "You cannot transfer money to yourself."
    );
  }

  if (amount > sender.account.balance) {
    throw new Error(
      "Insufficient funds."
    );
  }

  const transactionId =
    `TXN-${Date.now()}`;

  const timestamp =
    new Date().toISOString();

  const updatedSender = {
    ...sender,
    account: {
      ...sender.account,
      balance:
        sender.account.balance - amount,
    },
  };

  const updatedRecipient = {
    ...recipient,
    account: {
      ...recipient.account,
      balance:
        recipient.account.balance + amount,
    },
  };

  const senderTransaction = {
    id: transactionId,
    type: "debit",
    amount,
    status: "successful",
    description:
      `Transfer to ${recipient.name}`,
    date: timestamp,

    recipient: {
      name: recipient.name,
      accountNumber:
        recipient.account.accountNumber,
      bankName:
        recipient.account.bankName,
    },
  };

  const recipientTransaction = {
    id: transactionId,
    type: "credit",
    amount,
    status: "successful",
    description:
      `Transfer from ${sender.name}`,
    date: timestamp,

    sender: {
      name: sender.name,
      accountNumber:
        sender.account.accountNumber,
      bankName:
        sender.account.bankName,
    },
  };

  return {
    updatedSender,
    updatedRecipient,
    senderTransaction,
    recipientTransaction,
  };
}