import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/pages/Dashboard";
import { DailySales } from "./components/pages/DailySales";
import { Expenses } from "./components/pages/Expenses";
import { Services } from "./components/pages/Services";
import { Barbers } from "./components/pages/Barbers";
import { Stock } from "./components/pages/Stock";
import { Reports } from "./components/pages/Reports";
import { SettingsPage } from "./components/pages/SettingsPage";

// Import Auth Components
import { Login } from "./components/auth/Login";
import { Register } from "./components/auth/Register";
import { ForgotPassword } from "./components/auth/ForgotPassword";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [authPage, setAuthPage] = useState("login"); // 'login' | 'register' | 'forgot-password'
  const [isInitializing, setIsInitializing] = useState(true);

  // Check user session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("spesialis_cut_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem("spesialis_cut_user");
      }
    }
    setIsInitializing(false);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("spesialis_cut_user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("spesialis_cut_user");
    setAuthPage("login");
    setActivePage("dashboard"); // Reset active page
  };

  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-sm font-semibold text-slate-500">Memuat Sistem...</span>
        </div>
      </div>
    );
  }

  // Render Auth screens if not logged in
  if (!user) {
    if (authPage === "register") {
      return <Register onNavigate={setAuthPage} />;
    }
    if (authPage === "forgot-password") {
      return <ForgotPassword onNavigate={setAuthPage} />;
    }
    return <Login onLoginSuccess={handleLoginSuccess} onNavigate={setAuthPage} />;
  }

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={setActivePage} onLogout={handleLogout} />
      <main className="flex-1 overflow-y-auto">
        {activePage === "dashboard" && <Dashboard />}
        {activePage === "pemasukan" && <DailySales />}
        {activePage === "pengeluaran" && <Expenses />}
        {activePage === "layanan" && <Services />}
        {activePage === "barbers" && <Barbers />}
        {activePage === "stok" && <Stock />}
        {activePage === "laporan" && <Reports />}
        {activePage === "settings" && <SettingsPage />}
      </main>
    </div>
  );
}

