import { useState } from "react";
import { Search, Plus, X, User, Star, Pencil, Trash2 } from "lucide-react";

const initialBarbers = [
  { id: 1, name: "Jordan Smith", specialty: "Classic & Modern Cuts", status: "active", rating: 4.9, totalCuts: 120, revenue: 4120000, joinDate: "Jan 2023" },
  { id: 2, name: "Alex Kim", specialty: "Coloring & Styling", status: "active", rating: 4.8, totalCuts: 98, revenue: 3850000, joinDate: "Mar 2023" },
  { id: 3, name: "Sam Taylor", specialty: "Beard & Shave", status: "active", rating: 4.7, totalCuts: 84, revenue: 3100000, joinDate: "Jun 2023" },
  { id: 4, name: "Mark Evans", specialty: "Treatments", status: "active", rating: 4.5, totalCuts: 42, revenue: 1412000, joinDate: "Nov 2023" },
  { id: 5, name: "Chris Lee", specialty: "Hair Color", status: "inactive", rating: 4.3, totalCuts: 30, revenue: 900000, joinDate: "Feb 2024" },
];

const recentTransactions = [
  { customer: "Marcus Wright", service: "Classic Haircut", barber: "Jordan S.", date: "24 May 2024", amount: "Rp. 35,000" },
  { customer: "David Chen", service: "Hair Color", barber: "Sam T.", date: "24 May 2024", amount: "Rp. 85,000" },
  { customer: "Lukas Mueller", service: "Beard Trim", barber: "Alex K.", date: "23 May 2024", amount: "Rp. 25,000" },
  { customer: "James Wilson", service: "Classic Haircut", barber: "Jordan S.", date: "23 May 2024", amount: "Rp. 35,000" },
];

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

function BarberModal({ barber, onClose, onSave }) {
  const [form, setForm] = useState({
    name: barber?.name ?? "",
    specialty: barber?.specialty ?? "",
    status: barber?.status ?? "active",
    rating: barber?.rating ? String(barber.rating) : "4.5",
    totalCuts: barber?.totalCuts ? String(barber.totalCuts) : "0",
    revenue: barber?.revenue ? String(barber.revenue) : "0",
    joinDate: barber?.joinDate ?? "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onSave({
      name: form.name,
      specialty: form.specialty,
      status: form.status,
      rating: Number(form.rating),
      totalCuts: Number(form.totalCuts),
      revenue: Number(form.revenue),
      joinDate: form.joinDate,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontWeight: 700 }}>{barber ? "Edit Barber" : "Tambah Barber"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Nama</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }} placeholder="Nama barber" />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Spesialisasi</label>
            <input value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }} placeholder="Keahlian" />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400 bg-white" style={{ fontSize: "14px" }}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Tanggal Bergabung</label>
            <input value={form.joinDate} onChange={(e) => setForm({ ...form, joinDate: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }} placeholder="e.g. Jan 2023" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border border-gray-200 rounded-xl py-2.5 text-gray-600 hover:bg-gray-50 transition-colors" style={{ fontSize: "14px" }}>Batal</button>
            <button type="submit" className="flex-1 bg-orange-500 text-white rounded-xl py-2.5 hover:bg-orange-600 transition-colors" style={{ fontSize: "14px", fontWeight: 600 }}>Simpan</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function Barbers() {
  const [barbers, setBarbers] = useState(initialBarbers);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editBarber, setEditBarber] = useState();

  const filtered = barbers.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()));
  const activeCount = barbers.filter((b) => b.status === "active").length;

  const handleAdd = (b) => setBarbers((prev) => [...prev, { ...b, id: prev.length + 1 }]);
  const handleEdit = (b) => {
    setBarbers((prev) => prev.map((item) => (item.id === editBarber.id ? { ...b, id: item.id } : item)));
    setEditBarber(undefined);
  };
  const handleDelete = (id) => setBarbers((prev) => prev.filter((b) => b.id !== id));

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-gray-500" style={{ fontSize: "13px" }}>Welcome, Andi</p>
          <h1 className="text-orange-500" style={{ fontSize: "28px", fontWeight: 700 }}>
            Barber Profiles <span className="text-gray-400" style={{ fontSize: "16px", fontWeight: 400 }}>({activeCount} Active)</span>
          </h1>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2.5 rounded-xl hover:bg-orange-600 transition-colors"
          style={{ fontSize: "14px", fontWeight: 600 }}
        >
          <Plus size={16} />
          Add New Barber
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-orange-400 shadow-sm"
          style={{ fontSize: "14px" }}
          placeholder="Search barbers..."
        />
      </div>

      {/* Barber Cards Grid */}
      <div className="grid grid-cols-3 gap-4">
        {filtered.map((b) => (
          <div key={b.id} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <User size={20} className="text-orange-500" />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: "14px" }}>{b.name}</p>
                  <p className="text-gray-400" style={{ fontSize: "12px" }}>{b.specialty}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs ${b.status === "active" ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"}`}>
                {b.status}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-gray-100 mb-4">
              <div className="text-center">
                <p style={{ fontWeight: 700, fontSize: "16px" }}>{b.totalCuts}</p>
                <p className="text-gray-400" style={{ fontSize: "11px" }}>Haircuts</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Star size={12} className="text-orange-400 fill-orange-400" />
                  <span style={{ fontWeight: 700, fontSize: "16px" }}>{b.rating}</span>
                </div>
                <p className="text-gray-400" style={{ fontSize: "11px" }}>Rating</p>
              </div>
              <div className="text-center">
                <p className="text-orange-500" style={{ fontWeight: 700, fontSize: "13px" }}>{formatRp(b.revenue)}</p>
                <p className="text-gray-400" style={{ fontSize: "11px" }}>Revenue</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400" style={{ fontSize: "12px" }}>Joined {b.joinDate}</span>
              <div className="flex gap-2">
                <button onClick={() => setEditBarber(b)} className="w-8 h-8 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center hover:bg-orange-100 transition-colors">
                  <Pencil size={14} />
                </button>
                <button onClick={() => handleDelete(b.id)} className="w-8 h-8 rounded-lg bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-100 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 style={{ fontWeight: 600 }}>Recent Transactions</h3>
          <button className="text-orange-500" style={{ fontSize: "13px" }}>See all</button>
        </div>
        <div className="grid grid-cols-5 pb-2 border-b border-gray-100 text-gray-400" style={{ fontSize: "11px", fontWeight: 600 }}>
          <span>CUSTOMER</span><span>SERVICE</span><span>BARBER</span><span>DATE</span><span className="text-right">AMOUNT</span>
        </div>
        {recentTransactions.map((t, i) => (
          <div key={i} className="grid grid-cols-5 items-center py-3 border-b border-gray-50">
            <span style={{ fontWeight: 500, fontSize: "13px" }}>{t.customer}</span>
            <span className="text-gray-500" style={{ fontSize: "13px" }}>{t.service}</span>
            <span className="text-gray-500" style={{ fontSize: "13px" }}>{t.barber}</span>
            <span className="text-gray-500" style={{ fontSize: "13px" }}>{t.date}</span>
            <span className="text-right text-orange-500" style={{ fontWeight: 600, fontSize: "13px" }}>{t.amount}</span>
          </div>
        ))}
      </div>

      {showModal && <BarberModal onClose={() => setShowModal(false)} onSave={handleAdd} />}
      {editBarber && <BarberModal barber={editBarber} onClose={() => setEditBarber(undefined)} onSave={handleEdit} />}
    </div>
  );
}
