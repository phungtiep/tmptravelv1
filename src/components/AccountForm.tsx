"use client";

import { useState } from "react";
import { getSupabaseBrowser, isSupabaseConfigured } from "@/lib/supabase/client";

/**
 * Customer account — Phase 1 stub.
 * If Supabase Auth env keys are configured, real email/password + Google
 * sign-in runs through Supabase Auth. Otherwise the page explains that
 * auth is not configured yet and booking as a guest still works.
 */
export default function AccountPage({ locale }: { locale: string }) {
  const isVi = locale === "vi";
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setMessage(isVi ? "Chưa cấu hình Supabase Auth." : "Supabase Auth is not configured yet.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(
      error
        ? error.message
        : isVi
          ? "Đăng nhập thành công."
          : "Signed in successfully.",
    );
  };

  const googleSignIn = async () => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setMessage(isVi ? "Chưa cấu hình Supabase Auth." : "Supabase Auth is not configured yet.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
    if (error) setMessage(error.message);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900">
        {isVi ? "Đăng nhập" : "Login"}
      </h1>
      {!configured ? (
        <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {isVi
            ? "Tài khoản khách hàng chưa được bật — cần Supabase Auth (xem README). Bạn vẫn có thể đặt chỗ mà không cần tài khoản."
            : "Customer accounts are not enabled yet — Supabase Auth is needed (see README). You can still book as a guest."}
        </p>
      ) : null}
      <form onSubmit={signIn} className="mt-6 space-y-4 rounded-2xl border bg-white p-5 shadow-sm">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-gray-700">Email</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-gray-700">{isVi ? "Mật khẩu" : "Password"}</span>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
        </label>
        <button type="submit" className="w-full rounded-xl bg-brand-600 py-3 text-sm font-bold text-white hover:bg-brand-700">
          {isVi ? "Đăng nhập" : "Login"}
        </button>
        <button type="button" onClick={googleSignIn} className="w-full rounded-xl border py-3 text-sm font-bold text-gray-700 hover:bg-gray-50">
          {isVi ? "Đăng nhập bằng Google" : "Continue with Google"}
        </button>
        {message ? <p className="text-sm text-gray-600">{message}</p> : null}
      </form>
      <p className="mt-4 text-center text-sm text-gray-500">
        <a href={`/${locale}/account/bookings`} className="font-semibold text-brand-600 hover:underline">
          {isVi ? "Tra cứu booking bằng mã" : "Look up a booking by code"}
        </a>
      </p>
    </div>
  );
}
