import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
  useNavigation,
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
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import LoadingScreen from "./components/LoadingScreen";
import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ element }) {
  const { currentUser } = useAuth();
  return currentUser ? element : <Navigate to="/login" replace />;
}

function RootLayout() {
  const navigation = useNavigation();

  return (
    <>
      <LoadingScreen isLoading={navigation.state === "pending"} />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/dashboard", element: <ProtectedRoute element={<Dashboard />} /> },
      { path: "/send-money", element: <ProtectedRoute element={<SendMoney />} /> },
      { path: "/transfer-review", element: <ProtectedRoute element={<TransferReview />} /> },
      { path: "/transfer-success/:id", element: <ProtectedRoute element={<TransferSuccess />} /> },
      { path: "/transactions", element: <ProtectedRoute element={<Transactions />} /> },
      { path: "/transactions/:id", element: <ProtectedRoute element={<TransactionDetails />} /> },
      { path: "/transfer-processing", element: <ProtectedRoute element={<TransferProcessing />} /> },
      { path: "/accounts", element: <ProtectedRoute element={<Accounts />} /> },
      { path: "/add-money", element: <ProtectedRoute element={<AddMoney />} /> },
      { path: "/add-money/review", element: <ProtectedRoute element={<AddMoneyReview />} /> },
      { path: "/add-money/processing", element: <ProtectedRoute element={<AddMoneyProcessing />} /> },
      { path: "/settings", element: <ProtectedRoute element={<Settings />} /> },
      { path: "/profile", element: <ProtectedRoute element={<Profile />} /> },
      { path: "/", element: <Navigate to="/login" replace /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
