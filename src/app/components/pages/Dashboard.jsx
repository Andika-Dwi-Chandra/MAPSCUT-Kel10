import { useState } from "react";
import {
  DollarSign,
  Scissors,
  CreditCard,
  TrendingUp,
  Star,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const weeklyData = [
  { day: "Mon", revenue: 980 },
  { day: "Tue", revenue: 1100 },
  { day: "Wed", revenue: 1050 },
  { day: "Thu", revenue: 1400 },
  { day: "Fri", revenue: 1800 },
  { day: "Sat", revenue: 2450 },
  { day: "Sun", revenue: 1200 },
];

const monthlyData = [
  { day: "W1", revenue: 4200 },
  { day: "W2", revenue: 5100 },
  { day: "W3", revenue: 4800 },
  { day: "W4", revenue: 6200 },
];

const topServices = [
  { name: "Classic Haircut", icon: "✂️", revenue: "Rp. 65,000", bookings: null },
  { name: "Beard Trim", icon: "👤", revenue: "Rp. 2,800", bookings: null },
  { name: "Hair Color", icon: "🎨", revenue: "Rp. 2,250", bookings: "46 bookings" },
  { name: "Hot Towel Shave", icon: "🔴", revenue: "Rp. 992", bookings: "32 bookings" },
];

const recentTransactions = [
  { customer: "Marcus Wright", service: "Classic Haircut", barber: "Jordan S.", date: "24 May 2024", amount: "Rp. 35.00" },
  { customer: "David Chen", service: "Hair Color", barber: "Sam T.", date: "24 May 2024", amount: "Rp. 85.00" },
  { customer: "Lukas Mueller", service: "Beard Trim", barber: "Alex K.", date: "23 May 2024", amount: "Rp. 25.00" },
  { customer: "James Wilson", service: "Classic Haircut", barber: "Jordan S.", date: "23 May 2024", amount: "Rp. 35.00" },
];

const barberPerformance = [
  { name: "Jordan Smith", revenue: "Rp. 4,120", pct: 90 },
  { name: "Alex Kim", revenue: "Rp. 3,850", pct: 78 },
  { name: "Sam Taylor", revenue: "Rp. 3,100", pct: 65 },
  { name: "Mark Evans", revenue: "Rp. 1,412", pct: 32 },
];

export function Dashboard() {
  const [chartMode, setChartMode] = useState("weekly");
  const data = chartMode === "weekly" ? weeklyData : monthlyData;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <p className="text-gray-500" style={{ fontSize: "13px" }}>Welcome, Andi</p>
        <h1 className="text-orange-500" style={{ fontSize: "28px", fontWeight: 700 }}>Pembukuan</h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-gray-400" style={{ fontSize: "12px" }}>Total Revenue</p>
          <div className="flex items-end gap-2 mt-1">
            <DollarSign size={16} className="text-orange-400 mb-0.5" />
            <span style={{ fontSize: "20px", fontWeight: 700 }}>Rp. 12,482.50</span>
          </div>
          <span className="text-green-500" style={{ fontSize: "12px" }}>+12.5%</span>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-gray-400" style={{ fontSize: "12px" }}>Total Haircuts</p>
          <div className="flex items-end gap-2 mt-1">
            <Scissors size={16} className="text-orange-400 mb-0.5" />
            <span style={{ fontSize: "20px", fontWeight: 700 }}>412</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-gray-400" style={{ fontSize: "12px" }}>Total Expenses</p>
          <div className="flex items-end gap-2 mt-1">
            <CreditCard size={16} className="text-orange-400 mb-0.5" />
            <span style={{ fontSize: "20px", fontWeight: 700 }}>Rp. 3,120.40</span>
          </div>
        </div>
        <div className="bg-orange-500 rounded-2xl p-5 shadow-sm">
          <p className="text-orange-100" style={{ fontSize: "12px" }}>Net Profit</p>
          <div className="flex items-end gap-2 mt-1">
            <TrendingUp size={16} className="text-white mb-0.5" />
            <span className="text-white" style={{ fontSize: "20px", fontWeight: 700 }}>Rp. 9,362.10</span>
          </div>
        </div>
      </div>

      {/* Charts + Top Services */}
      <div className="grid grid-cols-3 gap-4">
        {/* Revenue Overview */}
        <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 style={{ fontWeight: 600 }}>Revenue Overview</h3>
              <p className="text-gray-400" style={{ fontSize: "12px" }}>Weekly performance tracker</p>
            </div>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setChartMode("weekly")}
                className={`px-3 py-1 rounded-md transition-colors ${chartMode === "weekly" ? "bg-orange-500 text-white" : "text-gray-500"}`}
                style={{ fontSize: "12px" }}
              >
                Weekly
              </button>
              <button
                onClick={() => setChartMode("monthly")}
                className={`px-3 py-1 rounded-md transition-colors ${chartMode === "monthly" ? "bg-orange-500 text-white" : "text-gray-500"}`}
                style={{ fontSize: "12px" }}
              >
                Monthly
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                itemStyle={{ color: "#f97316" }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#f97316"
                strokeWidth={2}
                fill="url(#revGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Services */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 style={{ fontWeight: 600 }}>Top Services</h3>
          <div className="mt-4 space-y-4">
            {topServices.map((s, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: "18px" }}>{s.icon}</span>
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: 500 }}>{s.name}</p>
                    {s.bookings && <p className="text-gray-400" style={{ fontSize: "11px" }}>{s.bookings}</p>}
                  </div>
                </div>
                <span className="text-orange-500" style={{ fontSize: "13px", fontWeight: 600 }}>{s.revenue}</span>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full text-orange-500 hover:text-orange-600 transition-colors" style={{ fontSize: "13px" }}>
            View full report
          </button>
        </div>
      </div>

      {/* Recent Transactions + Barber Performance */}
      <div className="grid grid-cols-3 gap-4">
        {/* Recent Transactions */}
        <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 style={{ fontWeight: 600 }}>Recent Transactions</h3>
            <button className="text-orange-500 hover:text-orange-600 transition-colors" style={{ fontSize: "13px" }}>
              See all
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-gray-400 border-b border-gray-100">
                <th className="text-left pb-2" style={{ fontSize: "11px", fontWeight: 600 }}>CUSTOMER</th>
                <th className="text-left pb-2" style={{ fontSize: "11px", fontWeight: 600 }}>SERVICE</th>
                <th className="text-left pb-2" style={{ fontSize: "11px", fontWeight: 600 }}>BARBER</th>
                <th className="text-left pb-2" style={{ fontSize: "11px", fontWeight: 600 }}>DATE</th>
                <th className="text-right pb-2" style={{ fontSize: "11px", fontWeight: 600 }}>AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((t, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-3" style={{ fontSize: "13px", fontWeight: 500 }}>{t.customer}</td>
                  <td className="py-3 text-gray-500" style={{ fontSize: "13px" }}>{t.service}</td>
                  <td className="py-3 text-gray-500" style={{ fontSize: "13px" }}>{t.barber}</td>
                  <td className="py-3 text-gray-500" style={{ fontSize: "13px" }}>{t.date}</td>
                  <td className="py-3 text-right text-orange-500" style={{ fontSize: "13px", fontWeight: 600 }}>{t.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Barber Performance */}
        <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col">
          <h3 style={{ fontWeight: 600 }}>Barber Performance</h3>
          <div className="mt-4 space-y-4 flex-1">
            {barberPerformance.map((b, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span style={{ fontSize: "13px", fontWeight: 500 }}>{b.name}</span>
                  <span className="text-gray-500" style={{ fontSize: "12px" }}>{b.revenue}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div
                    className="h-2 bg-orange-500 rounded-full"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {/* MVP Banner */}
          <div className="mt-4 bg-orange-500 rounded-xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-orange-400 flex items-center justify-center">
              <Star size={16} className="text-white" />
            </div>
            <div>
              <p className="text-orange-100" style={{ fontSize: "10px" }}>MVP THIS MONTH</p>
              <p className="text-white" style={{ fontSize: "13px", fontWeight: 700 }}>Jordan Smith</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
