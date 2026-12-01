export function LoadingGrid() {
  // Esto es un esqueleto visual que ocupa las tarjetas mientrsas llega la api.
  // role y aria-label comunican estado de la carga a lectores de pantalla
  return (
    <div
      role="status"
      aria-label="Cargando Productos"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {/* Creamos seis posiciones y las convertimos en tarjeta de marcador
            El indice servira como key porque esta luista fija no cambia de orden.
        El guion bajo es una convencion para indicar que un parametro no se utiliza; podriamos llamarle de otra forma */}
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 h-44 w-full rounded-xl bg-slate-200"></div>
          <div className="mb-2 h-5 w-3/4 rounded bg-slate-200"></div>
          <div className="mb-4 h-4 w-full rounded bg-slate-100"></div>
          <div className="flex items-center justify-between">
            <div className="h-6 w-20 rounded bg-slate-200" />
            <div className="h-6 w-16 rounded-full bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
