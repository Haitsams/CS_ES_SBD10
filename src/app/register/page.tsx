"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", username: "", email: "", phone: "", password: "", balance: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setForm({ ...form, [name]: type === "number" ? Number(value) : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await registerUser(form);
      router.push("/login");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-pink-100 backdrop-blur">
        <h1 className="bg-gradient-to-r from-pink-500 to-indigo-600 bg-clip-text text-3xl font-extrabold text-transparent">
          Buat Akun Baru
        </h1>
        <p className="mt-1 text-sm text-slate-500">Daftar untuk mulai berbelanja.</p>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Nama" name="name" value={form.name} onChange={handleChange} placeholder="Nama Lengkap" />
          <Field label="Username" name="username" value={form.username} onChange={handleChange} placeholder="Username" />
          <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@domain.com" className="md:col-span-2" />
          <Field label="No. HP" name="phone" value={form.phone} onChange={handleChange} placeholder="+62" />
          <Field label="Saldo Awal" name="balance" type="number" value={form.balance} onChange={handleChange} />
          <Field label="Password" name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" className="md:col-span-2" />

          {error && <p className="md:col-span-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 mt-2 w-full rounded-xl bg-gradient-to-r from-pink-500 to-indigo-600 py-3 font-semibold text-white shadow-lg shadow-pink-200 transition hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? "Mendaftarkan..." : "Daftar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-indigo-600 hover:underline">Masuk</Link>
        </p>
      </div>
    </section>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, className = "", ...rest } = props;
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      <input
        {...rest}
        required
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
    </label>
  );
}
