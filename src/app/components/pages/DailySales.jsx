import { useState } from "react";
import { UserPlus, X, ChevronLeft, ChevronRight, User } from "lucide-react";

const initialSales = [
  { id: 1, customer: "Andi", date: "04/05/2025", service: "Treatment", serviceDetail: "Creambat", amount: 1000000 },
  { id: 2, customer: "Ari Tonang", date: "04/05/2025", service: "Basic Haircut", serviceDetail: "", amount: 400000 },
  { id: 3, customer: "Jaki", date: "04/05/2025", service: "Basic Haircut", serviceDetail: "", amount: 250000 },
  { id: 4, customer: "Budi Santoso", date: "03/05/2025", service: "Coloring & Perm", serviceDetail: "Basic", amount: 600000 },
  { id: 5, customer: "Rizky Pratama", date: "03/05/2025", service: "Paket Hemat", serviceDetail: "Haircut + Creambat", amount: 300000 },
];

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID") + ",00";
}

function AddSaleModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    customer: "",
    date: "",
    service: "",
    serviceDetail: "",
    amount: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customer || !form.date || !form.service || !form.amount) return;
    onAdd({
      customer: form.customer,
      date: form.date,
      service: form.service,
      serviceDetail: form.serviceDetail,
      amount: Number(form.amount),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontWeight: 700 }}>Tambah Pemasukan</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Nama Customer</label>
            <input
              value={form.customer}
              onChange={(e) => setForm({ ...form, customer: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="Nama customer"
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
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Layanan</label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400 bg-white"
              style={{ fontSize: "14px" }}
            >
              <option value="">Pilih Layanan</option>
              <option>Basic Haircut</option>
              <option>Treatment</option>
              <option>Coloring & Perm</option>
              <option>Paket Hemat</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Detail Layanan</label>
            <input
              value={form.serviceDetail}
              onChange={(e) => setForm({ ...form, serviceDetail: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="Opsional"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Jumlah (Rp)</label>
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

const PAGE_SIZE = 5;

export function DailySales() {
  const [sales, setSales] = useState(initialSales);
  const [showModal, setShowModal] = useState(false);
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(sales.length / PAGE_SIZE);
  const paginated = sales.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const total = sales.reduce((s, e) => s + e.amount, 0);

  const handleAdd = (entry) => {
    setSales((prev) => [{ ...entry, id: prev.length + 1 }, ...prev]);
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
          <p className="text-gray-400" style={{ fontSize: "12px" }}>Total Pemasukan</p>
          <p style={{ fontWeight: 700, fontSize: "16px" }}>{formatRp(total)}</p>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 style={{ fontWeight: 700, fontSize: "20px" }}>Pemasukan</h2>
            <p className="text-gray-400" style={{ fontSize: "12px" }}>Recent Income</p>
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
          {paginated.map((s, i) => (
            <div
              key={s.id}
              className={`flex items-center gap-4 py-4 ${i < paginated.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <User size={16} className="text-gray-400" />
              </div>
              <div className="flex-1 grid grid-cols-4 gap-4 items-center">
                <span style={{ fontWeight: 600, fontSize: "14px" }}>{s.customer}</span>
                <span className="text-gray-500" style={{ fontSize: "13px" }}>{s.date}</span>
                <span className="text-orange-500" style={{ fontSize: "13px" }}>
                  {s.service}{s.serviceDetail ? ` – ${s.serviceDetail}` : ""}
                </span>
                <span className="text-right" style={{ fontWeight: 600, fontSize: "14px" }}>{formatRp(s.amount)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center disabled:opacity-30 hover:bg-orange-600 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-gray-500" style={{ fontSize: "13px" }}>{page + 1} / {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center disabled:opacity-30 hover:bg-orange-600 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {showModal && <AddSaleModal onClose={() => setShowModal(false)} onAdd={handleAdd} />}
    </div>
  );
}
