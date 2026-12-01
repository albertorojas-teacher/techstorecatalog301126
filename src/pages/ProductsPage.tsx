import { ErrorState } from "../components/ErrorState";
import { LoadingGrid } from "../components/LoadingGrid";
import { ProductCard } from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

export function ProductsPage() {
  // Hook para reunir los datos
  const { products, isLoading, error, refetch } = useProducts();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              Catalogo en Vivo
            </p>
            <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
              Productos Disponibles
            </h1>
          </div>
          {/* muestra el contador solo cuando termino la carga y no hay error */}
          {!isLoading && !error && (
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3.5 py-1 text-sm font-medium text-indigo-700">
              {products.length} productos encontrados
            </span>
          )}
        </header>
        {/* Si esta cargando, muestra el skeleton */}
        {isLoading && <LoadingGrid />}

        {/* Si falla, pasamos el mensaje y la funcion para volver a intentarlo */}
        {!isLoading && error && (
          <ErrorState message={error} onRetry={refetch} />
        )}

        {/* Una respuesta correcta tambien puede contener una lista vacia */}
        {!isLoading && !error && products.length === 0 && (
          <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
            No hay productos registrados en este momento
          </p>
        )}

        {!isLoading && !error && products.length > 0 && (
          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard
                key={product._id ?? product.id ?? index}
                product={product}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
