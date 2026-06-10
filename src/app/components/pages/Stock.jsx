import { useState } from "react";
import { Plus, X, ChevronLeft, ChevronRight } from "lucide-react";

const initialStock = [
  { id: 1, name: "Pomade", quantity: 15, status: "Tersedia" },
  { id: 2, name: "Hair Gell", quantity: 15, status: "Tersedia" },
  { id: 3, name: "Shampo", quantity: 15, status: "Tersedia" },
  { id: 4, name: "Hair Powder", quantity: 30, status: "Tersedia" },
  { id: 5, name: "Hair Color", quantity: 40, status: "Tersedia" },
  { id: 6, name: "Beard Oil", quantity: 8, status: "Tersedia" },
  { id: 7, name: "Hair Wax", quantity: 0, status: "Habis" },
];

function StockModal({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    name: item?.name ?? "",
    quantity: item?.quantity ? String(item.quantity) : "",
    status: item?.status ?? "Tersedia",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.quantity) return;
    const qty = Number(form.quantity);
    onSave({ name: form.name, quantity: qty, status: qty === 0 ? "Habis" : form.status });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontWeight: 700 }}>{item ? "Edit Stok" : "Tambah Stok"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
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
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Jumlah Stok</label>
            <input
              type="number"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400 bg-white"
              style={{ fontSize: "14px" }}
            >
              <option value="Tersedia">Tersedia</option>
              <option value="Habis">Habis</option>
            </select>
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

const PAGE_SIZE = 5;

export function Stock() {
  const [items, setItems] = useState(initialStock);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState();
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(items.length / PAGE_SIZE);
  const paginated = items.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleAdd = (s) => setItems((prev) => [...prev, { ...s, id: prev.length + 1 }]);
  const handleEdit = (s) => {
    setItems((prev) => prev.map((item) => (item.id === editItem.id ? { ...s, id: item.id } : item)));
    setEditItem(undefined);
  };
  const handleDelete = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <p className="text-gray-500" style={{ fontSize: "13px" }}>Welcome, Andi</p>
        <h1 className="text-orange-500" style={{ fontSize: "28px", fontWeight: 700 }}>Stok</h1>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 style={{ fontWeight: 700, fontSize: "20px" }}>Stok</h2>
            <p className="text-gray-400" style={{ fontSize: "12px" }}>Stok barang terkini</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2.5 rounded-xl hover:bg-orange-600 transition-colors"
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            <Plus size={16} />
            Tambah
          </button>
        </div>

        {/* Header row */}
        <div className="grid grid-cols-5 pb-3 border-b border-gray-100 text-gray-400" style={{ fontSize: "11px", fontWeight: 600 }}>
          <span className="col-span-2">NAMA BARANG</span>
          <span>JUMLAH</span>
          <span>STATUS</span>
          <span className="text-right">AKSI</span>
        </div>

        {paginated.map((item, i) => (
          <div key={item.id} className={`grid grid-cols-5 items-center py-4 ${i < paginated.length - 1 ? "border-b border-gray-100" : ""}`}>
            <span className="col-span-2" style={{ fontWeight: 500, fontSize: "14px" }}>{item.name}</span>
            <span style={{ fontSize: "14px" }}>{item.quantity}</span>
            <span>
              <span className={`px-3 py-1 rounded-full text-xs ${item.status === "Tersedia" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
                {item.status}
              </span>
            </span>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setEditItem(item)}
                className="px-3 py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                style={{ fontSize: "12px", fontWeight: 600 }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                style={{ fontSize: "12px", fontWeight: 600 }}
              >
                Hapus
              </button>
            </div>
          </div>
        ))}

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

      {showModal && <StockModal onClose={() => setShowModal(false)} onSave={handleAdd} />}
      {editItem && <StockModal item={editItem} onClose={() => setEditItem(undefined)} onSave={handleEdit} />}
    </div>
  );
}
