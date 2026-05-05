import { lazy, Suspense, useEffect, useState } from "react";
import { LoadingState } from "./components/common/LoadingState";

const AdminApp = lazy(() => import("./apps/AdminApp"));
const ShopApp = lazy(() => import("./apps/ShopApp"));

function currentMode() {
  if (typeof window === "undefined") return "shop";
  return window.location.pathname.startsWith("/admin") ||
    window.location.hash === "#/admin"
    ? "admin"
    : "shop";
}

export default function App() {
  const [mode, setMode] = useState(currentMode);

  useEffect(() => {
    const syncMode = () => setMode(currentMode());
    window.addEventListener("popstate", syncMode);
    window.addEventListener("hashchange", syncMode);
    return () => {
      window.removeEventListener("popstate", syncMode);
      window.removeEventListener("hashchange", syncMode);
    };
  }, []);

  return (
    <Suspense fallback={<LoadingState minHeight="100vh" />}>
      {mode === "admin" ? <AdminApp /> : <ShopApp />}
    </Suspense>
  );
}
