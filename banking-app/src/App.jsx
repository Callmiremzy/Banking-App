import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SendMoney from "./pages/SendMoney";
import TransferReview from "./pages/TransferReview";
import TransferSuccess from "./pages/TransferSuccess";
import Transactions from "./pages/Transactions";
import TransactionDetails from "./pages/TransactionDetails";
import TransferProcessing from "./pages/TransferProcessing";
import Accounts from "./pages/Accounts";
import AddMoney from "./pages/AddMoney";
import AddMoneyReview from "./pages/AddMoneyReview";
import AddMoneyProcessing from "./pages/AddMoneyProcessing";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/"
          element={
            <Navigate to="/login" />
          }
        />

        <Route
          path="/send-money"
          element={
            <SendMoney />
          }
        />

        <Route
          path="/transfer-review"
          element={
            <TransferReview />
          }
        />

        <Route
          path="/transfer-success/:id"
          element={
            <TransferSuccess />
          }
        />

        <Route
          path="/transactions"
          element={
            <Transactions />
          }
        />

        <Route
          path="/transactions/:id"
          element={
            <TransactionDetails />
          }
        />

        <Route
          path="/transfer-processing"
          element={
            <TransferProcessing />
          }
        />
        <Route
          path="/accounts"
          element={<Accounts />}
        />

        <Route
          path="/add-money"
          element={<AddMoney />}
        />

        <Route
          path="/add-money/review"
          element={<AddMoneyReview />}
        />

        <Route
          path="/add-money/processing"
          element={<AddMoneyProcessing />}
        /> 

      </Routes>

    </BrowserRouter>
  );
}

export default App;