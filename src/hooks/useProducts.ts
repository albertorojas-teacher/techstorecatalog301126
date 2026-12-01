import { useCallback, useEffect, useState } from "react";
import { fetchProducts } from "../services/product.service";
import type { Product, UseProductsResult } from "../types/product.types";

export function useProducts(): UseProductsResult {
  // useState conserva los valores entre renderizados. Cada setter actualiza
  // su estado y pide a React que vuelva a renderizar los componentes que lo usan
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);

  //   El contador hace que el efecto vuelve a ejecutarse. La forma con prev calcula
  // el siguiente valor a partir del estado anterior.
  // useCallback mantiene estabke la referencia de la funcion entre renderizados
  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  //   Este efecto cargara los productos al montar el componente y cuando cambia el reloadkey
  useEffect(() => {
    // La señal que permite cancelar la peticion si el efecto se limpia antes de terminar
    const controller = new AbortController();

    const loadProducts = async () => {
      // Antes de cada intento mostramos la carga y quitamos el error anterior
      setIsLoading(true);
      setError(null);
      try {
        // await espera la respuesa sin bloquear la interfaz
        const result = await fetchProducts(controller.signal);
        setProducts(result);
      } catch (err) {
        // Una cancelacion no es un fallo que deba mostrarse al usuario
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        // Javascript puede lanzar valores que no sean Error, usamos un mensaje
        // general en ese caso y conversamos el mensaje original cuando exista.
        const message =
          err instanceof Error
            ? err.message
            : "No se pudo conectar con el servidor";
        setError(message);
      } finally {
        // Finally se ejecuta tanto si la peticion funciona o si falla.
        // Evitamos actualizar la carga si este efecto ya fue cancelado
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  //   La pagina consume estos valores sin ocuparse de los detalles de la peticion
  return { products, isLoading, error, refetch };
}
