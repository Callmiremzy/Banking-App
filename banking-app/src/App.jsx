import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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
import { useAuth } from "./context/AuthContext";

function PrivateRoute({ element }) {
  const { currentUser } = useAuth();
  return currentUser ? element : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <PrivateRoute element={<Dashboard />} />
        <PrivateRoute element={<SendMoney />} />
        <PrivateRoute element={<TransferReview />} />
        <PrivateRoute element={<TransferSuccess />} />
        <PrivateRoute element={<Transactions />} />
        <PrivateRoute element={<TransactionDetails />} />
        <PrivateRoute element={<TransferProcessing />} />
        <PrivateRoute element={<Accounts />} />
        <PrivateRoute element={<AddMoney />} />
        <PrivateRoute element={<AddMoneyReview />} />
        <PrivateRoute element={<AddMoneyProcessing />} />
        <Route path="/" element={<Navigate to="/login"/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
