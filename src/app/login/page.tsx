"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email dan password harus diisi");
      return;
    }

    setLoading(true);

    // Simulate login — will be replaced with real API call
    setTimeout(() => {
      setUser({
        id: "1",
        name: "Andi Pratama",
        email: email,
        role: "superadmin",
        status: "active",
        division: "IT",
        join_date: new Date().toISOString(),
        created_at: new Date().toISOString(),
      });
      router.push("/dashboard");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--color-neutral-50)] to-[var(--color-neutral-100)] p-4">
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-[var(--color-brand-primary)] mb-4 shadow-lg">
            <span className="text-white font-bold text-2xl">T</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-neutral-900)]">TERADESK</h1>
          <p className="text-sm text-[var(--color-neutral-500)] mt-1">
            Sistem Manajemen Organisasi
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-[var(--color-neutral-100)] p-8">
          <h2 className="text-lg font-semibold text-[var(--color-neutral-800)] mb-1">
            Selamat Datang
          </h2>
          <p className="text-sm text-[var(--color-neutral-500)] mb-6">
            Masuk ke akun TERADESK Anda
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-medium text-[var(--color-neutral-600)]">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 text-sm text-[var(--color-neutral-700)] placeholder:text-[var(--color-neutral-400)] hover:border-[var(--color-neutral-300)] focus:border-[var(--color-brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-accent)] transition-colors"
                required
                autoFocus
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs font-medium text-[var(--color-neutral-600)]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 pr-9 text-sm text-[var(--color-neutral-700)] placeholder:text-[var(--color-neutral-400)] hover:border-[var(--color-neutral-300)] focus:border-[var(--color-brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-accent)] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-neutral-400)] hover:text-[var(--color-neutral-600)]"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-[var(--color-neutral-300)] text-[var(--color-brand-primary)] focus:ring-[var(--color-brand-accent)]"
                />
                <span className="text-xs text-[var(--color-neutral-600)]">Ingat saya</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[var(--color-brand-primary)] hover:underline"
              >
                Lupa password?
              </Link>
            </div>

            {error && (
              <div className="rounded-[var(--radius-md)] bg-[var(--color-danger-light)] border border-[var(--color-danger)]/20 px-4 py-2.5" role="alert">
                <p className="text-xs text-[var(--color-danger-dark)]">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] text-white text-sm font-medium hover:bg-[var(--color-brand-secondary)] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Memproses...
                </>
              ) : (
                "Masuk"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[var(--color-neutral-400)] mt-6">
          &copy; {new Date().getFullYear()} TERADESK. All rights reserved.
        </p>
      </div>
    </div>
  );
}
