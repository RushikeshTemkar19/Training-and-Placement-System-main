import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RequireRole({ allowedRoles = [], children }) {
  const { user } = useAuth();
  // If not authenticated, redirect to root (landing). If role not allowed, redirect to root.
  if (!user) return <Navigate to="/" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}