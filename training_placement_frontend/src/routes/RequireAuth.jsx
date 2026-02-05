import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  // If not authenticated, redirect to root so the Landing page is shown
  if (!user) return <Navigate to="/" state={{ from: location }} replace />;
  return children;
}