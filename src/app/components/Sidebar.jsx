import {
  LayoutDashboard,
  TrendingUp,
  Receipt,
  Scissors,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Package,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { id: "pemasukan", label: "Daily Sales", icon: <TrendingUp size={18} /> },
  { id: "pengeluaran", label: "Expenses", icon: <Receipt size={18} /> },
  { id: "layanan", label: "Services", icon: <Scissors size={18} /> },
  { id: "barbers", label: "Barbers", icon: <Users size={18} /> },
  { id: "stok", label: "Stok", icon: <Package size={18} /> },
  { id: "laporan", label: "Reports", icon: <BarChart3 size={18} /> },
  { id: "settings", label: "Settings", icon: <Settings size={18} /> },
];

export function Sidebar({ activePage, onNavigate, onLogout }) {
  return (
    <aside className="w-52 min-h-screen bg-white flex flex-col shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
          <Scissors size={18} className="text-white" />
        </div>
        <div className="leading-tight">
          <div className="text-orange-500" style={{ fontSize: "15px", fontWeight: 700 }}>
            Spesialis
          </div>
          <div className="text-orange-500" style={{ fontSize: "15px", fontWeight: 700 }}>
            Cut
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-left ${
                active
                  ? "bg-orange-50 text-orange-500"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
              style={{ fontSize: "14px", fontWeight: active ? 600 : 400 }}
            >
              <span className={active ? "text-orange-500" : "text-gray-400"}>
                {item.icon}
              </span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-6">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors text-left"
          style={{ fontSize: "14px" }}
        >
          <LogOut size={18} className="text-gray-400" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
