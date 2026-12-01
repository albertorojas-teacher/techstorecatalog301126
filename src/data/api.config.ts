// Vite obtiene urls de las variables de entorno con prefijo VITE_
// Estas variables se incluyen en el navegador, no guardes secretos aqui
export const API_CONFIG = {
  PRODUCTS_URL: import.meta.env.VITE_PRODUCTS_URL,
} as const;
// as const converva la propiedad solo lectura para typescript
