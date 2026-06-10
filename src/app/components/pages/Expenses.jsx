import { useState } from "react";
import { UserPlus, X, Zap, Droplets, Package, Cpu, Scissors } from "lucide-react";

const initialExpenses = [
  { id: 1, name: "Listrik", date: "04/05/2025", category: "Elektronik & lampu", description: "Tagihan listrik bulanan", amount: 1000000, icon: "⚡" },
  { id: 2, name: "Shampo", date: "04/05/2025", category: "Shampo Rambut", description: "Pembelian shampo", amount: 500000, icon: "🧴" },
  { id: 3, name: "Produk", date: "04/05/2025", category: "Gell, Pomade, Powder, Spray", description: "Produk styling rambut", amount: 500000, icon: "🧪" },
  { id: 4, name: "Electronik", date: "04/05/2025", category: "Hairdryer, dll", description: "Peralatan elektronik", amount: 2000000, icon: "🔌" },
  { id: 5, name: "Alat Cukur", date: "04/05/2025", category: "Gunting, Sisir, dll", description: "Peralatan cukur", amount: 200000, icon: "✂️" },
];

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID") + ",00";
}

function AddExpenseModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    category: "",
    description: "",
    amount: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.date || !form.amount) return;
    onAdd({
      name: form.name,
      date: form.date,
      category: form.category,
      description: form.description,
      amount: Number(form.amount),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontWeight: 700 }}>Tambah Pengeluaran</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Kategori Barang</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400 bg-white"
              style={{ fontSize: "14px" }}
            >
              <option value="">Pilih Kategori</option>
              <option>Elektronik & lampu</option>
              <option>Shampo Rambut</option>
              <option>Produk Styling</option>
              <option>Peralatan Cukur</option>
              <option>Lainnya</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Nama Barang</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="Nama barang"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Tanggal</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Deskripsi</label>
            <input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="Keterangan"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Jumlah Barang</label>
            <input
              type="number"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Harga Barang (Rp)</label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="0"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-200 rounded-xl py-2.5 text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontSize: "14px" }}
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 bg-orange-500 text-white rounded-xl py-2.5 hover:bg-orange-600 transition-colors"
              style={{ fontSize: "14px", fontWeight: 600 }}
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function Expenses() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [showModal, setShowModal] = useState(false);

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const handleAdd = (entry) => {
    setExpenses((prev) => [{ ...entry, id: prev.length + 1, icon: "📦" }, ...prev]);
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <p className="text-gray-500" style={{ fontSize: "13px" }}>Welcome, Andi</p>
        <h1 className="text-orange-500" style={{ fontSize: "28px", fontWeight: 700 }}>Pembukuan</h1>
      </div>

      {/* Total Card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm w-64 flex items-center gap-4">
        <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
          <span className="text-orange-500" style={{ fontSize: "18px" }}>💳</span>
        </div>
        <div>
          <p className="text-gray-400" style={{ fontSize: "12px" }}>Total Pengeluaran</p>
          <p style={{ fontWeight: 700, fontSize: "16px" }}>{formatRp(total)}</p>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 style={{ fontWeight: 700, fontSize: "20px" }}>Pengeluaran</h2>
            <p className="text-gray-400" style={{ fontSize: "12px" }}>Recent Transactions</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2.5 rounded-xl hover:bg-orange-600 transition-colors"
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            <UserPlus size={16} />
            Tambah
          </button>
        </div>

        <div className="space-y-0">
          {expenses.map((e, i) => (
            <div
              key={e.id}
              className={`flex items-center gap-4 py-4 ${i < expenses.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <span style={{ fontSize: "20px" }}>{e.icon}</span>
              </div>
              <div className="flex-1 grid grid-cols-4 gap-4 items-center">
                <span className="text-orange-500" style={{ fontWeight: 600, fontSize: "14px" }}>{e.name}</span>
                <span className="text-gray-500" style={{ fontSize: "13px" }}>{e.date}</span>
                <span className="text-orange-400" style={{ fontSize: "13px" }}>{e.category}</span>
                <span className="text-right" style={{ fontWeight: 600, fontSize: "14px" }}>{formatRp(e.amount)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && <AddExpenseModal onClose={() => setShowModal(false)} onAdd={handleAdd} />}
    </div>
  );
}
