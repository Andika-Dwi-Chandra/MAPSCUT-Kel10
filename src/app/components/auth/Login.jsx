import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ShieldAlert, Sparkles, User } from "lucide-react";
import { Logo } from "../Logo";

export function Login({ onLoginSuccess, onNavigate }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.username.trim()) {
      setError("Username atau Email tidak boleh kosong");
      return;
    }
    if (!form.password) {
      setError("Password tidak boleh kosong");
      return;
    }
    if (form.password.length < 4) {
      setError("Password minimal 4 karakter");
      return;
    }

    setIsLoading(true);
    // Simulasikan delay network ke Laravel backend
    setTimeout(() => {
      setIsLoading(false);
      // Mock login berhasil untuk demo
      onLoginSuccess({
        name: form.username.split("@")[0],
        email: form.username.includes("@") ? form.username : `${form.username}@spesialiscut.com`,
        role: "Administrator",
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-gradient-to-br from-slate-50 via-orange-50/10 to-slate-100 text-slate-800">
      
      {/* Kolom Kiri: Branding (Logo & Welcome) */}
      <div className="hidden lg:flex lg:col-span-5 flex-col justify-center items-center p-12 bg-white/40 border-r border-slate-200/50 backdrop-blur-md relative overflow-hidden">
        {/* Abstract Background Glows */}
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-orange-200/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full bg-amber-200/20 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-sm text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 leading-tight mb-8">
            Selamat datang,<br />
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Di Spesialist Cut
            </span>
          </h1>
          <div className="p-8 bg-white rounded-3xl shadow-xl border border-slate-100 transform hover:scale-[1.02] transition-transform duration-300">
            <Logo />
          </div>
        </div>
      </div>

      {/* Kolom Kanan: Form Login */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12 relative">
        {/* Glow for mobile */}
        <div className="absolute top-[10%] right-[10%] w-[50%] h-[50%] rounded-full bg-orange-100/40 blur-[80px] lg:hidden pointer-events-none" />

        {/* Small branding for responsive/mobile view */}
        <div className="lg:hidden flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
              <span className="text-white text-sm font-bold">✂</span>
            </div>
            <span className="font-black tracking-wider uppercase text-lg">
              Spesialis<span className="text-orange-500">cut</span>
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-800">Masuk ke Akun Anda</h2>
        </div>

        {/* Floating Card */}
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-slate-100/70 border border-slate-100/80 p-8 sm:p-10 relative z-10 backdrop-blur-sm">
          
          {/* Avatar Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-full bg-orange-50 border-2 border-orange-500/10 flex items-center justify-center text-orange-500 shadow-inner">
              <User size={30} className="stroke-[1.5]" />
            </div>
          </div>

          <h2 className="hidden lg:block text-2xl font-bold text-center text-slate-800 mb-6">
            Log In
          </h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-start gap-2.5 p-3.5 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl text-xs animate-[shake_0.4s_ease-in-out]">
                <ShieldAlert size={16} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Username / Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Mail size={18} />
                </span>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="Masukkan username atau email"
                  disabled={isLoading}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate("forgot-password")}
                  className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors"
                >
                  Lupa Password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Lock size={18} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Masukkan password Anda"
                  disabled={isLoading}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 rounded-2xl pl-11 pr-11 py-3.5 text-sm transition-all outline-none"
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

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                id="remember_me"
                type="checkbox"
                className="w-4 h-4 text-orange-500 border-slate-300 rounded focus:ring-orange-500/30 accent-orange-500"
              />
              <label htmlFor="remember_me" className="ml-2 text-xs text-slate-500 select-none cursor-pointer">
                Ingat saya di perangkat ini
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full relative bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm rounded-2xl py-4 shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all duration-150 flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Menghubungkan...</span>
                </div>
              ) : (
                <span>Login</span>
              )}
            </button>
          </form>

          {/* Register Callout */}
          <div className="mt-8 text-center text-xs text-slate-500">
            Belum memiliki akun?{" "}
            <button
              onClick={() => onNavigate("register")}
              className="font-bold text-orange-500 hover:text-orange-600 underline transition-colors"
            >
              Daftar Sekarang
            </button>
          </div>

        </div>
      </div>
      
    </div>
  );
}
