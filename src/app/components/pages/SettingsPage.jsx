import { useState } from "react";
import { Save, Eye, EyeOff, User, Bell, Shield, Store } from "lucide-react";

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profil");
  const [showPass, setShowPass] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profil, setProfil] = useState({ name: "Andi", email: "andi@spesialiscut.com", phone: "08123456789" });
  const [toko, setToko] = useState({ nama: "Spesialis Cut", alamat: "Jl. Barbershop No. 10, Jakarta", jam: "09:00 - 21:00" });
  const [notif, setNotif] = useState({ email: true, daily: true, weekly: false });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: "profil", label: "Profil", icon: <User size={16} /> },
    { id: "toko", label: "Toko", icon: <Store size={16} /> },
    { id: "notifikasi", label: "Notifikasi", icon: <Bell size={16} /> },
    { id: "keamanan", label: "Keamanan", icon: <Shield size={16} /> },
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <p className="text-gray-500" style={{ fontSize: "13px" }}>Welcome, Andi</p>
        <h1 className="text-orange-500" style={{ fontSize: "28px", fontWeight: 700 }}>Settings</h1>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="col-span-1">
          <div className="bg-white rounded-2xl p-3 shadow-sm space-y-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-left ${activeTab === t.id ? "bg-orange-50 text-orange-500" : "text-gray-500 hover:bg-gray-50"}`}
                style={{ fontSize: "14px", fontWeight: activeTab === t.id ? 600 : 400 }}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="col-span-3 bg-white rounded-2xl p-6 shadow-sm">
          {activeTab === "profil" && (
            <div className="space-y-5">
              <h2 style={{ fontWeight: 700, fontSize: "18px" }}>Profil Pengguna</h2>
              <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <User size={28} className="text-orange-500" />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: "16px" }}>{profil.name}</p>
                  <p className="text-gray-400" style={{ fontSize: "13px" }}>Administrator</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Nama Lengkap</label>
                  <input value={profil.name} onChange={(e) => setProfil({ ...profil, name: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Email</label>
                  <input type="email" value={profil.email} onChange={(e) => setProfil({ ...profil, email: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>No. Telepon</label>
                  <input value={profil.phone} onChange={(e) => setProfil({ ...profil, phone: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
                </div>
              </div>
            </div>
          )}

          {activeTab === "toko" && (
            <div className="space-y-5">
              <h2 style={{ fontWeight: 700, fontSize: "18px" }}>Informasi Toko</h2>
              <div>
                <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Nama Toko</label>
                <input value={toko.nama} onChange={(e) => setToko({ ...toko, nama: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
              </div>
              <div>
                <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Alamat</label>
                <textarea value={toko.alamat} onChange={(e) => setToko({ ...toko, alamat: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400 resize-none"
                  style={{ fontSize: "14px" }} rows={3} />
              </div>
              <div>
                <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Jam Operasional</label>
                <input value={toko.jam} onChange={(e) => setToko({ ...toko, jam: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
              </div>
            </div>
          )}

          {activeTab === "notifikasi" && (
            <div className="space-y-5">
              <h2 style={{ fontWeight: 700, fontSize: "18px" }}>Pengaturan Notifikasi</h2>
              {[
                { key: "email", label: "Notifikasi Email", desc: "Terima laporan melalui email" },
                { key: "daily", label: "Laporan Harian", desc: "Ringkasan pendapatan harian" },
                { key: "weekly", label: "Laporan Mingguan", desc: "Ringkasan performa mingguan" },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <p style={{ fontWeight: 500, fontSize: "14px" }}>{item.label}</p>
                    <p className="text-gray-400" style={{ fontSize: "12px" }}>{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setNotif({ ...notif, [item.key]: !notif[item.key] })}
                    className={`relative w-12 h-6 rounded-full transition-colors ${notif[item.key] ? "bg-orange-500" : "bg-gray-200"}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notif[item.key] ? "translate-x-7" : "translate-x-1"}`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "keamanan" && (
            <div className="space-y-5">
              <h2 style={{ fontWeight: 700, fontSize: "18px" }}>Keamanan Akun</h2>
              <div>
                <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Password Lama</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 pr-10 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
                  <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Password Baru</label>
                <input type="password" placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
              </div>
              <div>
                <label className="block text-gray-600 mb-1" style={{ fontSize: "13px" }}>Konfirmasi Password Baru</label>
                <input type="password" placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-400" style={{ fontSize: "14px" }} />
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSave}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-colors ${saved ? "bg-green-500" : "bg-orange-500 hover:bg-orange-600"} text-white`}
              style={{ fontSize: "14px", fontWeight: 600 }}
            >
              <Save size={16} />
              {saved ? "Tersimpan!" : "Simpan Perubahan"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
