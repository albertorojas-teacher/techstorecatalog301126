import { API_CONFIG } from "../data/api.config";
import type { Product } from "../types/product.types";

// El servicio concentra la comunicacion con la API. signal es opcional y permite
// que quien la llama cancele la peticion mediante AbortController

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(API_CONFIG.PRODUCTS_URL, { signal });

  // fetch no lanza un error automaticamente por respuestas HTTP como 404 o 500
  if (!response.ok) {
    throw new Error(`Error del servidor (HTTP ${response.status})`);
  }

  //   Convertimos el cuerpo de json en un valor javascript
  const data = await response.json();

  //   vamos a aceptar tres formatos de respuesta y devolvemos siempre el Array
  // diretcamente dentro de "products" o dentro de data

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.products)) {
    return data.products;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  // Si ninguno coincide, el hook recibira el error y lo mostrara en la pagina
  throw new Error("Formato de respuesta inesperado desde la Api");
}
