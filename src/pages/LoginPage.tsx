import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";
import { Eye, EyeOff, LogIn, Calendar } from "lucide-react";

export default function LoginPage() {
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nim.trim() || !password) {
      toast.error("NIM dan password wajib diisi!");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = login(nim, password);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center relative overflow-hidden px-4">
      {/* Decorative background blobs */}
      <div className="absolute top-[-120px] left-[-120px] w-96 h-96 bg-indigo-700/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-80px] w-80 h-80 bg-violet-700/15 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md animate-fade-in">
        {/* Logo & Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 mb-4">
            <Calendar className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white mb-1">EventHub</h1>
          <p className="text-slate-400 text-sm">Sistem Manajemen Event — Masuk ke akun Anda</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* NIM Field */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                NIM (Nomor Induk Mahasiswa)
              </label>
              <input
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="Masukkan NIM Anda"
                className="input-field"
                autoComplete="username"
                maxLength={20}
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="input-field pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Hint */}
            <div className="bg-indigo-900/20 border border-indigo-500/20 rounded-lg p-3">
              <p className="text-xs text-indigo-300 font-mono">
                <span className="font-semibold">NIM:</span> 24090107 &nbsp;|&nbsp;
                <span className="font-semibold">Password:</span> 24090107
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Memverifikasi...
                </span>
              ) : (
                <>
                  <LogIn size={16} />
                  Masuk ke Dashboard
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          © 2024 EventHub — Irfan Maulan Saputra · 24090107
        </p>
      </div>
    </div>
  );
}
