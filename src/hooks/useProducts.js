import { useMemo } from 'react';
import { productService } from '@/services/productService';

export const useProducts = (params) => useMemo(() => productService.getProducts(params), [params]);
