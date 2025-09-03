import React, { useState } from "react";
import "./styles/main-layout-style.css";
import { useAuth } from "../auth/auth-provider";
import { useRouter } from "../hooks/useRouter";
import CreateQuote from "../components/create-quote/create-quote";
import { ToastProvider } from "../components/toast";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [openCreateQuote, setOpenCreateQuote] = useState(false);
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <ToastProvider>
      <div className="main-layout">
        <div className="main-layout-actions">
          <button
            onClick={() => setOpenCreateQuote(true)}
            className="create-quote-btn"
          >
            <i className="fa-solid fa-plus"></i> Create new quote
          </button>
          <button onClick={handleLogout} className="logout-btn">
            <i className="fa-solid fa-right-from-bracket"></i> Log out
          </button>
        </div>

        <CreateQuote
          isOpen={openCreateQuote}
          onClose={() => setOpenCreateQuote(false)}
        />

        <div className="main-layout-content">{children}</div>
      </div>
    </ToastProvider>
  );
};

export default MainLayout;
