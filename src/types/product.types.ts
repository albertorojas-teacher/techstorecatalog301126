// Describir la forma esperada de un producto. ? indica campos opcionales
// campos opcionales pueden llegar o no en la respuesta
export interface Product {
  _id?: string;
  id?: string | number;
  name: string;
  description?: string;
  price: number;
  category?: string;
  stock?: number;
  image?: string;
}

// Contrato que el hook devuelva: datos, estados de carga, error y reintento.
export interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  // string | null significa que el error puede ser un mensaje o no exisitir
  error: string | null;
  refetch: () => void;
}
