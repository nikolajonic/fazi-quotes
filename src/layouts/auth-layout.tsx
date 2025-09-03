import React from "react";
import "./styles/auth-layout-style.css";

const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="auth-layout">
    <div className="auth-layout-content">{children}</div>
  </div>
);

export default AuthLayout;
