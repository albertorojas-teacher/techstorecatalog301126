// Message es el texto del error, onRetry es una funcion recibida del padre
interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    // Role alert permite que las tecnologias de asistencia anuncien el error
    <div
      className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-8 text-center"
      role="alert"
    >
      <p className="text-sm font-semibold uppercase tracking-wider text-red-600">
        Error de conexion
      </p>
      <h2 className="mt-2 text-xl font-bold text-slate-900">
        No pudimos cargar el Catalogo
      </h2>
      <p className="mt-2 text-sm text-slate-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 cursor-pointer"
      >
        Reintentar Conexión
      </button>
    </div>
  );
}
