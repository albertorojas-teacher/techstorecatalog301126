import type { Product } from "../types/product.types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  // Intl.NumberFormat transforma el numero de price en un precio en euros con formato español
  const formattedPrice = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(product.price);

  //   Si la api no indica Stock, la interfaz considera el producto disponible
  const hasStock = product.stock === undefined || product.stock > 0;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow:md">
      <div className="relative h-48 w-full bg-slate-100">
        {/* Lazy retrasa la carga de la imagen hasta que sea necesaria */}
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm font-medium text-slate-400">
            Sin imagen disponible
          </div>
        )}

        {/* Los campos opcionales solo se muestran cuando tienen contenido */}
        {product.category && (
          <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {product.category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-bold text-slate-900">{product.name}</h2>
        {product.description && (
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">
            {product.description}
          </p>
        )}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xl font-extrabold text-indigo-600">
            {formattedPrice}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-sm font-semibold ${hasStock ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}
          >
            {product.stock !== undefined
              ? hasStock
                ? `Stock: ${product.stock}`
                : "Agotado"
              : "Disponible"}
          </span>
        </div>
      </div>
    </article>
  );
}
