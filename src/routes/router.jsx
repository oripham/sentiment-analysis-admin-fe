import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ForgotPassword from "../pages/ForgotPassword";
import Home from "../pages/Home";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import PostManagement from "../pages/PostManagement";
import Profile from "../pages/Profile";
import UserManagement from "../pages/UserManagement";
// Kiểm tra login - DISABLED (bỏ login check)
const ProtectedRoute = ({ children }) => {
  // Always allow access without checking login
  return children;
};

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,

  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/",
    element: <ProtectedRoute>
      <MainLayout />
    </ProtectedRoute>,
    children: [
      { index: true, element: <Home /> },
      { path: "users", element: <UserManagement /> },
      { path: "posts", element: <PostManagement /> },
      { path: "profile", element: <Profile /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

export default router;
