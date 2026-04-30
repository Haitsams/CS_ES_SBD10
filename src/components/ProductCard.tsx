import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", minimumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100">
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image_url} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl font-bold text-white/70">
            {product.name?.[0] ?? "?"}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-slate-800">{product.name}</h3>
        {product.description && (
          <p className="mt-1 line-clamp-2 text-sm text-slate-500">{product.description}</p>
        )}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-indigo-600">{formatted}</span>
          <button className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 hover:bg-slate-700">
            Beli
          </button>
        </div>
      </div>
    </article>
  );
}
