import { Navigate, Outlet } from "react-router-dom";

export default function AdminRoute() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "admin") {
    alert("You are not authorized to access the admin page!");
    return <Navigate to="/home"/>;
  }

  return <Outlet />;
}