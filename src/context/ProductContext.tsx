import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import axios from 'axios';
import { Part, SearchFilters } from '../types';

interface ProductContextProps {
  products: Part[];
  totalProducts: number;
  totalPages: number;
  loading: boolean;
  error: Error | null;
  setLoading: (loading: boolean) => void;
  fetchProducts: (page: number, perPage: number, category?: number, tag?: string, search?: string) => Promise<void>;
  fetchProductsByMnf: (mnf: string) => Promise<void>;
}

const ProductContext = createContext<ProductContextProps | undefined>(undefined);

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [products, setProducts] = useState<Part[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchProducts = useCallback(async (
    page: number = 1,
    perPage: number = 20,
    category?: number,
    tag?: string,
    search?: string
  ) => {
    setLoading(true);
    setError(null);

    try {
      const params: Record<string, any> = {
        page,
        per_page: perPage,
        _timestamp: Date.now()
      };

      if (category) {
        params.category = category;
      }

      if (tag) {
        params.tag = tag;
      }

      if (search) {
        params.search = search;
        params.meta_key = 'MNF_ID';
        params.meta_value = search;
        params.meta_compare = 'LIKE';
      }

      const response = await axios.get(`${import.meta.env.VITE_API_URL}/products`, {
        headers: {
          'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
          'Content-Type': 'application/json'
        },
        params
      });

      const totalItems = parseInt(response.headers['x-wp-total'], 10);
      const totalPages = Math.ceil(totalItems / perPage);

      const productsWithDetails = response.data.map((product: Part) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(product.short_description || '', 'text/html');

        function getTextContent(label: string) {
          const element = Array.from(doc.querySelectorAll('p.Body b')).find(
            (b) => b?.textContent?.trim() === label
          );
          return element?.nextSibling?.textContent?.trim() || '';
        }

        const year = getTextContent("YEAR:");
        const mnfId = product.meta_data?.find(meta => meta.key === 'MNF_ID')?.value;

        return {
          ...product,
          productDescription: doc.querySelector('p em')?.textContent || '',
          brand: getTextContent("BRAND:"),
          model: getTextContent("MODEL:"),
          engine: getTextContent("ENGINE:"),
          fuelType: getTextContent("FUEL TYPE:"),
          transmission: getTextContent("TRANSMISSION:"),
          startYear: year?.split('-')[0] || '',
          endYear: year?.split('-')[1] || '',
          mnfId: mnfId || ''
        };
      });

      setProducts(productsWithDetails);
      setTotalProducts(totalItems);
      setTotalPages(totalPages);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setError(err instanceof Error ? err : new Error('Failed to fetch products'));
      // Return empty arrays on error to prevent undefined states
      setProducts([]);
      setTotalProducts(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, []);

const fetchProductsByMnf = useCallback(async (mnf: string) => {
  setLoading(true);
  setError(null);

  try {
    const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/wp-json/custom-wc/v1/search-product/`, {
      headers: {
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      params: { query: mnf }
    });

    // Parse product details like in fetchProducts
    const productsWithDetails = response.data.map((product: Part) => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(product.short_description || '', 'text/html');

      function getTextContent(label: string) {
        const element = Array.from(doc.querySelectorAll('p.Body b')).find(
          (b) => b?.textContent?.trim() === label
        );
        return element?.nextSibling?.textContent?.trim() || '';
      }

      const year = getTextContent("YEAR:");
      const mnfId = product.meta_data?.find(meta => meta.key === 'MNF_ID')?.value;

      return {
        ...product,
        productDescription: doc.querySelector('p em')?.textContent || '',
        brand: getTextContent("BRAND:"),
        model: getTextContent("MODEL:"),
        engine: getTextContent("ENGINE:"),
        fuelType: getTextContent("FUEL TYPE:"),
        transmission: getTextContent("TRANSMISSION:"),
        startYear: year?.split('-')[0] || '',
        endYear: year?.split('-')[1] || '',
        mnfId: mnfId || ''
      };
    });

    setProducts(productsWithDetails);
    setTotalProducts(productsWithDetails.length);
    setTotalPages(1);
  } catch (err) {
    console.error("Failed to fetch products by MNF:", err);
    setError(err instanceof Error ? err : new Error('Failed to fetch products by MNF'));
    setProducts([]);
    setTotalProducts(0);
    setTotalPages(0);
  } finally {
    setLoading(false);
  }
}, []);




  useEffect(() => {
    fetchProducts(1, 20).catch(() => {
      // Handle initial load error silently
      setProducts([]);
      setTotalProducts(0);
      setTotalPages(0);
      setLoading(false);
    });
  }, [fetchProducts]);

  const value = {
    products,
    totalPages,
    loading,
    totalProducts,
    error,
    setLoading,
    fetchProducts,
    fetchProductsByMnf
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};