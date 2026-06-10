import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/pages/Dashboard";
import { DailySales } from "./components/pages/DailySales";
import { Expenses } from "./components/pages/Expenses";
import { Services } from "./components/pages/Services";
import { Barbers } from "./components/pages/Barbers";
import { Stock } from "./components/pages/Stock";
import { Reports } from "./components/pages/Reports";
import { SettingsPage } from "./components/pages/SettingsPage";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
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
