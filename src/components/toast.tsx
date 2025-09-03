import React, { createContext, useContext, useState, useRef } from "react";

type Severity = "success" | "error" | "info";

type Toast = {
  id: number;
  message: React.ReactNode;
  severity: Severity;
};

type ToastContextType = {
  showToast: (
    message: React.ReactNode,
    severity?: Severity,
    duration?: number
  ) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(1);

  const showToast = (
    message: React.ReactNode,
    severity: Severity = "success",
    duration = 3000
  ) => {
    const id = idRef.current++;
    setToasts((prev) => [...prev, { id, message, severity }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      duration
    );
  };

  const icons: Record<Severity, string> = {
    success: "fas fa-circle-check",
    error: "fas fa-circle-xmark",
    info: "fas fa-circle-exclamation",
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={styles.container}>
        {toasts.map((t) => (
          <div
            key={t.id}
            style={{ ...styles.toast, ...styles.severity[t.severity] }}
          >
            <i className={icons[t.severity]} style={styles.icon} />
            <span style={{ flex: 1 }}>{t.message}</span>
            <button
              style={styles.closeBtn}
              onClick={() =>
                setToasts((prev) => prev.filter((x) => x.id !== t.id))
              }
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

const styles: {
  container: React.CSSProperties;
  toast: React.CSSProperties;
  severity: Record<Severity, React.CSSProperties>;
  icon: React.CSSProperties;
  closeBtn: React.CSSProperties;
} = {
  container: {
    position: "fixed",
    right: 12,
    top: 12,
    display: "flex",
    flexDirection: "column" as const,
    gap: 8,
    zIndex: 9999,
  },
  toast: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    minWidth: 240,
    padding: "10px 12px",
    borderRadius: 6,
    color: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
  severity: {
    success: { background: "#78b865" },
    error: { background: "#ba6763" },
    info: { background: "#e0cd4c" },
  },
  icon: {
    fontSize: 18,
    color: "#fff",
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "inherit",
    cursor: "pointer",
    fontSize: 16,
  },
};
