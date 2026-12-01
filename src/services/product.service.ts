import { API_CONFIG } from "../data/api.config";
import type { Product } from "../types/product.types";

// El servicio concentra la comunicación con la API. signal es opcional y
// permite que quien llama cancele la petición mediante AbortController.
export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(API_CONFIG.PRODUCTS_URL, { signal });

  // fetch no lanza un error automáticamente por respuestas HTTP como 404 o 500.
  if (!response.ok) {
    throw new Error(`Error del servidor (HTTP ${response.status})`);
  }

  // Convertimos el cuerpo JSON en un valor de JavaScript.
  const data = await response.json();

  // Aceptamos tres formatos de respuesta y devolvemos siempre el array:
  // directamente, dentro de "products" o dentro de "data".
  // Estas comprobaciones no validan los campos individuales de cada producto.
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.products)) {
    return data.products;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  // Si ninguno coincide, el hook recibirá el error y lo mostrará en la página.
  throw new Error("Formato de respuesta inesperado desde la API.");
}
