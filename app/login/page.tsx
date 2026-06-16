"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const configured =
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setError("Email hoặc mật khẩu không đúng.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Có lỗi xảy ra. Vui lòng thử lại.");
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ink px-5">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-6 block text-center font-mono text-xs uppercase tracking-widest text-white/40 hover:text-cargo"
        >
          ← Về trang chủ
        </Link>

        <div className="rounded-xl border border-white/10 bg-white p-8 shadow-lift">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-navy font-mono text-lg font-bold text-cargo">
              T
            </span>
            <div>
              <h1 className="font-bold text-ink">Trang quản trị</h1>
              <p className="font-mono text-xs text-steel">Đăng nhập</p>
            </div>
          </div>

          {!configured && (
            <p className="mt-5 rounded-md bg-cargo/10 p-3 text-xs text-cargo-deep">
              Chưa cấu hình Supabase. Hãy thêm biến môi trường rồi mới đăng nhập
              được.
            </p>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-cargo focus:ring-2 focus:ring-cargo/30"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Mật khẩu
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-cargo focus:ring-2 focus:ring-cargo/30"
              />
            </div>

            {error && <p className="text-sm text-stamp">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-60"
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
