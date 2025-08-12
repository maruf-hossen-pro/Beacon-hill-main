// app/shop/page.tsx
import Link from "next/link";
import { getProducts } from "../../lib/products";

export default function ShopPage() {
  const products = getProducts(); // server-side read from /public/products

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Shop</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <div key={p.id} className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <Link href={`/shop/${p.id}`}>
              <img src={p.cover} alt={p.name} className="w-full h-64 object-cover" />
            </Link>
            <div className="p-4">
              <Link href={`/shop/${p.id}`} className="text-lg font-semibold hover:underline">
                {p.name}
              </Link>
              <div className="mt-1 text-blue-600 font-bold">${p.price.toFixed(2)}</div>
              <Link
                href={`/shop/${p.id}`}
                className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-green-500 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
