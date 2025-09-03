const LoadingScreen = () => (
  <div
    role="status"
    aria-live="polite"
    style={{
      display: "grid",
      placeItems: "center",
      minHeight: "100dvh",
      fontSize: 20,
      letterSpacing: 0.2,
      background: "#395087",
      color: "#fff",
    }}
  >
    Loading…
  </div>
);

export default LoadingScreen;
