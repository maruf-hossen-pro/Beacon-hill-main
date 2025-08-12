import { notFound } from "next/navigation";
import { getProduct } from "../../../lib/products";
import { ProductGallery, ColorDots, QtyAndCTA } from "../../../components/product-client";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) return notFound();

  const featureImgs = product.images.length ? product.images : [product.cover];
  const features = [
    {
      title: "IDEAL FOR ACTIVE INDIVIDUALS",
      text: "Supports knee injuries such as MCL and ACL tears, strains and sprains, and reduces the risk of re‑injury.",
      img: featureImgs[1] ?? product.cover,
      flip: false,
    },
    {
      title: "OPEN PATELLA DESIGN",
      text: "Thermal compression and non‑slip supportive design assist in injury recovery.",
      img: featureImgs[2] ?? product.cover,
      flip: true,
    },
    {
      title: "MEDIAL & LATERAL SUPPORT",
      text: "Dual reinforced structure helps support ligaments, tendons and joints; components are removable if less support is needed.",
      img: featureImgs[3] ?? product.cover,
      flip: false,
    },
    {
      title: "PERFECT FOR EXERCISE",
      text: "Breathable, lightweight construction keeps the brace comfortable even while active.",
      img: featureImgs[4] ?? product.cover,
      flip: true,
    },
    {
      title: "CUSTOMIZED COMPRESSION",
      text: "Extra‑strong hook & loop fastening straps can be adjusted to the exact amount of support you need.",
      img: featureImgs[5] ?? product.cover,
      flip: false,
    },
    {
      title: "WEAR ON EITHER LEG",
      text: "Straps can be adjusted for left or right leg with the same secure fit and stability.",
      img: featureImgs[6] ?? product.cover,
      flip: true,
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-sm text-blue-600 mb-4">
        <a href="/shop" className="hover:text-green-500">&larr; Back to Shop</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductGallery images={product.images} />

        <div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="text-gray-600 mt-2">{product.subtitle}</p>

          <div className="mt-5">
            <div className="text-sm font-medium mb-2">Color</div>
            <ColorDots />
          </div>

          <div className="mt-5">
            <div className="text-sm font-medium mb-2">Size</div>
            <select className="w-full border rounded px-3 py-2">
              <option value="">Select size</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>
          </div>

          <div className="mt-5">
            <div className="text-sm font-medium mb-2">Quantity</div>
            <QtyAndCTA />
          </div>

          <div className="grid grid-cols-3 text-sm mt-4">
            <div className="border p-3 rounded-l">
              <div className="font-semibold">Shipping Time</div>
              <p className="text-gray-600 mt-1">
                We ship from multiple locations across the United States. Orders placed before 5 PM (local time) may ship the same day.
              </p>
              <p className="mt-2 text-gray-700 text-xs">
                <span className="font-semibold">Tracking Number:</span> 21377853252
              </p>
            </div>
            <div className="border-t border-b p-3">
              <div className="font-semibold">Return Policy</div>
              <p className="text-gray-600 mt-1">30-day returns. Items must be unused and in original packaging.</p>
            </div>
            <div className="border p-3 rounded-r">
              <div className="font-semibold">Product Guarantee</div>
              <p className="text-gray-600 mt-1">Products undergo routine quality checks in ISO-certified facilities.</p>
            </div>
          </div>
        </div>
      </div>

      <h2 className="mt-10 mb-4 text-lg font-semibold">Features</h2>
      <div className="space-y-10">
        {features.map((f, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {!f.flip ? (
              <>
                <img src={f.img} alt={f.title} className="w-full rounded-md border" />
                <div>
                  <h3 className="text-xs font-bold tracking-wide">{f.title}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{f.text}</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h3 className="text-xs font-bold tracking-wide">{f.title}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{f.text}</p>
                </div>
                <img src={f.img} alt={f.title} className="w-full rounded-md border" />
              </>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 border-t pt-6">
        <h3 className="text-base font-semibold">Product Description</h3>
        <p className="text-gray-700 mt-2 text-sm leading-7">{product.description}</p>
      </div>

      <footer className="text-center text-xs text-gray-500 mt-10 py-6 border-t">
        <div>© 2025 Techtastic LLC</div>
        <div>contact: (213) 778-5325</div>
      </footer>
    </main>
  );
}
