import { BrowserRouter, Routes, Route, Navigate, useNavigation } from "react-router-dom";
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
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import LoadingScreen from "./components/LoadingScreen";
import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ element }) {
  const { currentUser } = useAuth();
  return currentUser ? element : <Navigate to="/login" />;
}

function App() {
  const navigation = useNavigation();

  return (
    <BrowserRouter>
      {/* Show loading screen while navigation is pending */}
      <LoadingScreen isLoading={navigation.state === "pending"} />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
        <Route path="/send-money" element={<ProtectedRoute element={<SendMoney />} />} />
        <Route path="/transfer-review" element={<ProtectedRoute element={<TransferReview />} />} />
        <Route path="/transfer-success/:id" element={<ProtectedRoute element={<TransferSuccess />} />} />
        <Route path="/transactions" element={<ProtectedRoute element={<Transactions />} />} />
        <Route path="/transactions/:id" element={<ProtectedRoute element={<TransactionDetails />} />} />
        <Route path="/transfer-processing" element={<ProtectedRoute element={<TransferProcessing />} />} />
        <Route path="/accounts" element={<ProtectedRoute element={<Accounts />} />} />
        <Route path="/add-money" element={<ProtectedRoute element={<AddMoney />} />} />
        <Route path="/add-money/review" element={<ProtectedRoute element={<AddMoneyReview />} />} />
        <Route path="/add-money/processing" element={<ProtectedRoute element={<AddMoneyProcessing />} />} />
        <Route path="/settings" element={<ProtectedRoute element={<Settings />} />} />
        <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
        <Route path="/" element={<Navigate to="/login"/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
