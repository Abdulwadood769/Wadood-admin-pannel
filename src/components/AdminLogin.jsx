import React, { useState } from "react";
import { api, saveSession } from "../lib/api";

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (result.user?.role !== "admin") throw new Error("This account does not have admin access.");
      saveSession(result.token, result.user);
      onLogin(result.user);
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xl shadow-slate-900/5 space-y-6">
        <div>
          <p className="text-blue-600 text-xs tracking-[.18em] font-bold">SHOP.CO ADMIN</p>
          <h1 className="text-2xl font-bold text-slate-900 mt-2">Sign in to dashboard</h1>
          <p className="text-sm text-slate-500 mt-2">Use an account whose backend role is admin.</p>
        </div>
        {error && <p className="rounded-xl bg-rose-50 border border-rose-100 text-rose-700 p-3 text-sm">{error}</p>}
        <label className="block text-sm font-medium text-slate-700">Email
          <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500" />
        </label>
        <label className="block text-sm font-medium text-slate-700">Password
          <input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500" />
        </label>
        <button disabled={busy} className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 py-3 font-semibold text-white shadow-md shadow-blue-600/15 transition-colors">{busy ? "Signing in..." : "Login"}</button>
      </form>
    </div>
  );
}
