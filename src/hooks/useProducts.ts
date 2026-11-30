import { useCallback, useEffect, useState } from "react";
import { fetchProducts } from "../services/product.service";
import { Product, UseProductsResult } from "../types/product.types";

export function useProducts(): UseProductsResult {}
