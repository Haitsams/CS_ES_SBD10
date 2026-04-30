import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="mb-4 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
        Sistem Basis Data
      </span>
      <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-6xl">
        E-commerce Redis
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600">
        Haitsam Ahmad Fakhri_2406357740_Modul10
      </p>
      <div className="mt-10 flex gap-4">
        <Link href="/login" className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:scale-105 hover:bg-indigo-700">
          Masuk
        </Link>
        <Link href="/products" className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50">
          Lihat Produk
        </Link>
      </div>
    </section>
  );
}
