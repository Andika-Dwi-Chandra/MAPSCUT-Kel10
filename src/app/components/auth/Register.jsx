import React, { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff, ShieldAlert, Sparkles, ArrowLeft } from "lucide-react";
import { Logo } from "../Logo";

export function Register({ onNavigate, onRegisterSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim()) {
      setError("Nama Lengkap tidak boleh kosong");
      return;
    }
    if (!form.email.trim()) {
      setError("Email tidak boleh kosong");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Format email tidak valid");
      return;
    }
    if (!form.password) {
      setError("Password tidak boleh kosong");
      return;
    }
    if (form.password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Konfirmasi password tidak cocok");
      return;
    }

    setIsLoading(true);
    // Simulasikan delay network ke Laravel API
    setTimeout(() => {
      setIsLoading(false);
      setSuccess("Pendaftaran berhasil! Mengalihkan ke halaman login...");
      
      // Mengalihkan ke login setelah 1.5 detik
      setTimeout(() => {
        if (onRegisterSuccess) {
          onRegisterSuccess();
        } else {
          onNavigate("login");
        }
      }, 1500);
    }, 1200);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-gradient-to-br from-slate-50 via-orange-50/10 to-slate-100 text-slate-800">
      
      {/* Kolom Kiri: Branding (Logo & Welcome) */}
      <div className="hidden lg:flex lg:col-span-5 flex-col justify-center items-center p-12 bg-white/40 border-r border-slate-200/50 backdrop-blur-md relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-orange-200/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full bg-amber-200/20 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-sm text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-[11px] font-bold uppercase tracking-wider">
            <Sparkles size={12} className="animate-pulse" />
            Join Spesialis Cut
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 leading-tight mb-8">
            Daftar Akun<br />
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Barbershop Anda
            </span>
          </h1>
          <div className="p-8 bg-white rounded-3xl shadow-xl border border-slate-100 transform hover:scale-[1.02] transition-transform duration-300">
            <Logo />
          </div>
        </div>
      </div>

      {/* Kolom Kanan: Form Register */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12 relative">
        {/* Mobile glow */}
        <div className="absolute top-[10%] right-[10%] w-[50%] h-[50%] rounded-full bg-orange-100/40 blur-[80px] lg:hidden pointer-events-none" />

        {/* Back Button */}
        <button
          onClick={() => onNavigate("login")}
          className="absolute top-6 left-6 lg:left-12 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-semibold text-sm group"
        >
          <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
          <span>Kembali</span>
        </button>

        {/* Floating Card */}
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-10 relative z-10">
          
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Buat Akun
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            Daftarkan akun admin baru untuk mengelola keuangan barbershop
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start gap-2.5 p-3.5 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl text-xs animate-[shake_0.4s_ease-in-out]">
                <ShieldAlert size={16} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="flex items-start gap-2.5 p-3.5 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-r-xl text-xs">
                <Sparkles size={16} className="flex-shrink-0 mt-0.5 text-green-600" />
                <span>{success}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Nama Lengkap
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <User size={18} />
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Masukkan nama lengkap"
                  disabled={isLoading || success}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 rounded-2xl pl-11 pr-4 py-3 text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  disabled={isLoading || success}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 rounded-2xl pl-11 pr-4 py-3 text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Lock size={18} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Minimal 6 karakter"
                  disabled={isLoading || success}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 rounded-2xl pl-11 pr-11 py-3 text-sm transition-all outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Konfirmasi Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Lock size={18} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  placeholder="Ulangi password"
                  disabled={isLoading || success}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 rounded-2xl pl-11 pr-4 py-3 text-sm transition-all outline-none"
                />
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start pt-1">
              <input
                id="terms"
                type="checkbox"
                required
                className="w-4 h-4 text-orange-500 border-slate-300 rounded focus:ring-orange-500/30 accent-orange-500 mt-0.5"
              />
              <label htmlFor="terms" className="ml-2 text-xs text-slate-500 select-none cursor-pointer leading-normal">
                Saya menyetujui <span className="font-bold text-orange-500 hover:underline">Syarat & Ketentuan</span> yang berlaku di Spesialis Cut.
              </label>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={isLoading || success}
              className="w-full relative bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm rounded-2xl py-3.5 shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all duration-150 flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none mt-2"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Mendaftarkan...</span>
                </div>
              ) : (
                <span>Daftar Akun</span>
              )}
            </button>
          </form>

          {/* Login Callout */}
          <div className="mt-6 text-center text-xs text-slate-500">
            Sudah memiliki akun?{" "}
            <button
              onClick={() => onNavigate("login")}
              className="font-bold text-orange-500 hover:text-orange-600 underline transition-colors"
            >
              Login Di Sini
            </button>
          </div>

        </div>
      </div>
      
    </div>
  );
}
