import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Download, Calendar } from "lucide-react";

const monthlyRevenue = [
  { month: "Jan", pemasukan: 8500000, pengeluaran: 2100000 },
  { month: "Feb", pemasukan: 9200000, pengeluaran: 1800000 },
  { month: "Mar", pemasukan: 7800000, pengeluaran: 2500000 },
  { month: "Apr", pemasukan: 10500000, pengeluaran: 3000000 },
  { month: "Mei", pemasukan: 12000000, pengeluaran: 2800000 },
  { month: "Jun", pemasukan: 11500000, pengeluaran: 3200000 },
];

const serviceBreakdown = [
  { name: "Basic Haircut", value: 40 },
  { name: "Treatment", value: 25 },
  { name: "Coloring & Perm", value: 20 },
  { name: "Paket Hemat", value: 15 },
];

const COLORS = ["#f97316", "#fb923c", "#fdba74", "#fed7aa"];

const dailyTrend = [
  { day: "Sen", value: 980000 },
  { day: "Sel", value: 1100000 },
  { day: "Rab", value: 1050000 },
  { day: "Kam", value: 1400000 },
  { day: "Jum", value: 1800000 },
  { day: "Sab", value: 2450000 },
  { day: "Min", value: 1200000 },
];

function formatRpShort(n) {
  if (n >= 1000000) return `Rp ${(n / 1000000).toFixed(1)}jt`;
  if (n >= 1000) return `Rp ${(n / 1000).toFixed(0)}rb`;
  return `Rp ${n}`;
}

const summaryStats = [
  { label: "Total Pemasukan (Bulan Ini)", value: "Rp 12.000.000", trend: "+8.5%", up: true },
  { label: "Total Pengeluaran (Bulan Ini)", value: "Rp 2.800.000", trend: "-2.1%", up: false },
  { label: "Laba Bersih", value: "Rp 9.200.000", trend: "+12.3%", up: true },
  { label: "Total Transaksi", value: "412", trend: "+5.2%", up: true },
];

export function Reports() {
  const [period, setPeriod] = useState("monthly");

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-gray-500" style={{ fontSize: "13px" }}>Welcome, Andi</p>
          <h1 className="text-orange-500" style={{ fontSize: "28px", fontWeight: 700 }}>Laporan</h1>
        </div>
        <div className="flex items-center gap-3">
          {/* Period Selector */}
          <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            {["weekly", "monthly", "yearly"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg transition-colors capitalize ${period === p ? "bg-orange-500 text-white" : "text-gray-500 hover:bg-gray-50"}`}
                style={{ fontSize: "13px" }}
              >
                {p === "weekly" ? "Mingguan" : p === "monthly" ? "Bulanan" : "Tahunan"}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-gray-600" style={{ fontSize: "13px" }}>
            <Download size={15} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {summaryStats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-gray-400" style={{ fontSize: "12px" }}>{s.label}</p>
            <p style={{ fontSize: "18px", fontWeight: 700, marginTop: "4px" }}>{s.value}</p>
            <span className={`text-sm ${s.up ? "text-green-500" : "text-red-500"}`} style={{ fontSize: "12px" }}>{s.trend}</span>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>Pemasukan vs Pengeluaran</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyRevenue} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => formatRpShort(v)} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <Tooltip
              formatter={(v) => [`Rp ${v.toLocaleString("id-ID")}`, ""]}
              contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
            />
            <Legend />
            <Bar dataKey="pemasukan" name="Pemasukan" fill="#f97316" radius={[6, 6, 0, 0]} />
            <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#fed7aa" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line + Pie */}
      <div className="grid grid-cols-2 gap-4">
        {/* Daily Trend */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>Tren Pendapatan Harian</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => formatRpShort(v)} tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`Rp ${v.toLocaleString("id-ID")}`, "Pendapatan"]} contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
              <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={2.5} dot={{ fill: "#f97316", r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Service Breakdown */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>Distribusi Layanan</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={serviceBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {serviceBreakdown.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, ""]} />
              <Legend iconType="circle" iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
