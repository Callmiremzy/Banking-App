function AccountInfo({ account }) {

  return (
    <div className="account-info">

      <div className="section-header">
        <h2>Account Information</h2>
      </div>

      <div className="account-grid">

        <div>
          <span>Account Type</span>
          <strong>
            {account.accountType}
          </strong>
        </div>

        <div>
          <span>Currency</span>
          <strong>
            {account.currency}
          </strong>
        </div>

        <div>
          <span>Account Number</span>
          <strong>
            {account.accountNumber}
          </strong>
        </div>

        <div>
          <span>Routing Number</span>
          <strong>
            {account.routingNumber}
          </strong>
        </div>

      </div>

    </div>
  );
}

export default AccountInfo;