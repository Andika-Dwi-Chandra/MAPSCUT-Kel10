import React, { useState } from "react";
import { Mail, ArrowLeft, ShieldAlert, CheckCircle, Sparkles } from "lucide-react";
import { Logo } from "../Logo";

export function ForgotPassword({ onNavigate }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email tidak boleh kosong");
      return;
    }
    if (!email.includes("@")) {
      setError("Format email tidak valid");
      return;
    }

    setIsLoading(true);
    // Simulasikan delay network ke Laravel API
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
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
            Security Center
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 leading-tight mb-8">
            Pemulihan<br />
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Kata Sandi
            </span>
          </h1>
          <div className="p-8 bg-white rounded-3xl shadow-xl border border-slate-100 transform hover:scale-[1.02] transition-transform duration-300">
            <Logo />
          </div>
        </div>
      </div>

      {/* Kolom Kanan: Form Forgot Password */}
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
          
          {!success ? (
            <>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                Lupa Password?
              </h2>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Jangan khawatir! Masukkan alamat email terdaftar Anda di bawah ini, kami akan mengirimkan tautan untuk mengatur ulang password Anda.
              </p>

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
                    Alamat Email
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                      <Mail size={18} />
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      disabled={isLoading}
                      className="w-full bg-slate-50/50 border border-slate-200 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Reset Button */}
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
                      <span>Mengirim Tautan...</span>
                    </div>
                  ) : (
                    <span>Kirim Tautan Reset</span>
                  )}
                </button>
              </form>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-6">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-500 shadow-inner">
                  <CheckCircle size={36} className="stroke-[1.5] animate-[bounce_1s_ease-in-out_1]" />
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-slate-800 mb-3">
                Tautan Telah Dikirim!
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed px-2 mb-8">
                Kami telah mengirimkan instruksi pemulihan password ke email <span className="font-semibold text-slate-700">{email}</span>. Silakan periksa kotak masuk atau spam email Anda.
              </p>

              <button
                onClick={() => onNavigate("login")}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-2xl py-3.5 transition-colors"
              >
                Kembali ke Login
              </button>
            </div>
          )}

        </div>
      </div>
      
    </div>
  );
}
