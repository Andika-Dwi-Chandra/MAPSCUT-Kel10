import { useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";

const initialServices = [
  { id: 1, name: "Basic Haircut", type: "Basic Haircut", price: 60000 },
  { id: 2, name: "Treatment", type: "Creambat", price: 60000 },
  { id: 3, name: "Coloring & Perm", type: "Basic", price: 100000 },
  { id: 4, name: "Paket Hemat", type: "Haircut + Creambat", price: 100000 },
  { id: 5, name: "Coloring & Perm", type: "Perming", price: 250000 },
];

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID") + ",00";
}

function ServiceModal({ service, onClose, onSave }) {
  const [form, setForm] = useState({
    name: service?.name ?? "",
    type: service?.type ?? "",
    price: service?.price ? String(service.price) : "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    onSave({ name: form.name, type: form.type, price: Number(form.price) });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontWeight: 700 }}>{service ? "Edit Layanan" : "Tambah Layanan"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Nama Layanan</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="Nama layanan"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Tipe / Detail</label>
            <input
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="Tipe layanan"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Harga (Rp)</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400"
              style={{ fontSize: "14px" }}
              placeholder="0"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border border-gray-200 rounded-xl py-2.5 text-gray-600 hover:bg-gray-50 transition-colors" style={{ fontSize: "14px" }}>
              Batal
            </button>
            <button type="submit" className="flex-1 bg-orange-500 text-white rounded-xl py-2.5 hover:bg-orange-600 transition-colors" style={{ fontSize: "14px", fontWeight: 600 }}>
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function Services() {
  const [services, setServices] = useState(initialServices);
  const [showModal, setShowModal] = useState(false);
  const [editService, setEditService] = useState();

  const handleAdd = (s) => {
    setServices((prev) => [...prev, { ...s, id: prev.length + 1 }]);
  };

  const handleEdit = (s) => {
    setServices((prev) => prev.map((item) => (item.id === editService.id ? { ...s, id: item.id } : item)));
    setEditService(undefined);
  };

  const handleDelete = (id) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <p className="text-gray-500" style={{ fontSize: "13px" }}>Welcome, Andi</p>
        <h1 className="text-orange-500" style={{ fontSize: "28px", fontWeight: 700 }}>Services</h1>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 style={{ fontWeight: 700, fontSize: "20px" }}>Layanan</h2>
            <p className="text-gray-400" style={{ fontSize: "12px" }}>Recent Services</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2.5 rounded-xl hover:bg-orange-600 transition-colors"
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            <Plus size={16} />
            Tambah Layanan
          </button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-4 pb-3 border-b border-gray-100 text-gray-400" style={{ fontSize: "11px", fontWeight: 600 }}>
          <span>NAMA LAYANAN</span>
          <span>TIPE</span>
          <span>HARGA</span>
          <span className="text-right">AKSI</span>
        </div>

        {services.map((s, i) => (
          <div key={s.id} className={`grid grid-cols-4 items-center py-4 ${i < services.length - 1 ? "border-b border-gray-100" : ""}`}>
            <span className="text-orange-500" style={{ fontWeight: 600, fontSize: "14px" }}>{s.name}</span>
            <span className="text-gray-500" style={{ fontSize: "13px" }}>{s.type}</span>
            <span style={{ fontWeight: 600, fontSize: "14px" }}>{formatRp(s.price)}</span>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => { setEditService(s); }}
                className="w-8 h-8 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center hover:bg-orange-100 transition-colors"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => handleDelete(s.id)}
                className="w-8 h-8 rounded-lg bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-100 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <ServiceModal onClose={() => setShowModal(false)} onSave={handleAdd} />
      )}
      {editService && (
        <ServiceModal service={editService} onClose={() => setEditService(undefined)} onSave={handleEdit} />
      )}
    </div>
  );
}
