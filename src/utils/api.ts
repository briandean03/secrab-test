import { Part, SearchFilters, Vendor } from '../types';
import { sampleParts } from './mockData';
import axios from 'axios';

// Helper function to filter parts based on search criteria
function filterParts(parts: Part[], filters: SearchFilters): Part[] {

  return parts.filter(part => {

  // Parse the short_description HTML string
  const parser = new DOMParser();
  const doc = parser.parseFromString(part.short_description, 'text/html');

  function getTextContent(label: string) {
    const element = Array.from(doc.querySelectorAll('p.Body b')).find(
      (b) => b.textContent.trim() === label
    );
    return element?.nextSibling?.textContent.trim();
  }

  const brand = getTextContent("BRAND:");
  const model = getTextContent("MODEL:");
  const engine = getTextContent("ENGINE:");
    const year = getTextContent("YEAR:");
    const startYear = year?.split('-')[0];
    const endYear = year?.split('-')[1];
  const fuelType = getTextContent("FUEL TYPE:");
  const transmission = getTextContent("TRANSMISSION:");



    if (filters.vinNumber) {
      const { brand, model, engineType, year } = filters;
      // const [startYear, endYear] = part.year.toString().split(' - ').map(Number);
      const isBrandMatch = part.name?.toLowerCase() === brand?.toLowerCase();
      const isModelMatch = model?.toLowerCase() === model?.toLowerCase();
      const isTrimMatch = (typeof engineType === 'string' && (
        part.engineType?.toLowerCase() === engineType.toLowerCase() ||
        part.trim?.toLowerCase() === engineType.toLowerCase()
      ));
      const isYearMatch = Number(year) >= startYear && Number(year) <= (endYear || startYear);

      if (!(isBrandMatch && isModelMatch && isTrimMatch && isYearMatch)) return false;
    }

    if (filters.brand && brand !== filters.brand) return false;
    if (filters.model && model !== filters.model) return false;
    if (filters.engineType && engine !== filters.engineType) return false;
    if (filters.category && part.category !== filters.category) return false;
    if (filters.condition && part.condition !== filters.condition) return false;
    if (filters.yearRange) {
      if (part.year < filters.yearRange.start || part.year > filters.yearRange.end) return false;
    }
    if (filters.priceRange) {
      if (part.price < filters.priceRange.min || part.price > filters.priceRange.max) return false;
    }
    return true;
  });
}

// Create an Axios instance with the base URL and authorization headers
const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/wp-json/wc/v3`,
  headers: {
    'Authorization': 'Basic Y2tfMmJiYzZkOTc0NGExMDk4NTY2YzY0OTJiYzk2MjIxYWU0N2Q2ZWMwYzpjc18yZmQyY2IzN2Y3YTcyNTFhZTQ3MzhjMmM3ZWRlNzk0YzQ5Yjg0NjFi',
    'Content-Type': 'application/json'
  }
});
const apiClientVendor = axios.create({
  baseURL: import.meta.env.VITE_DOKAN_URL,
  headers: {
    'Authorization': `Bearer ${JSON.parse(localStorage.getItem('vendorUserData') || '{}').authToken}`,
    'Content-Type': 'application/json'
  }
});

export async function fetchProductById(id: string): Promise<Part | null> {
  try {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return null;
  }
}

export async function fetchVendorById(id: string): Promise<Vendor | null> {

  try {
    const response = await axios.get(`${import.meta.env.VITE_DOKAN_URL}/stores/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor by ID:', error);
    return null;
  }
}

export async function fetchVendorParts(page: number = 1, perPage: number = 20): Promise<{ parts: Part[], totalPages: number,totalItems:number }> {
  try {
    const response = await apiClientVendor.get(`/products`, {
      params: {
        page,
        per_page: perPage,
        _timestamp: new Date().getTime(),
      }
    });

    const totalItems = parseInt(response.headers['x-wp-total'], 10);
    const totalPages = Math.ceil(totalItems / perPage);
              const productsWithDetails = response.data.map((product: Part) => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(product.short_description, 'text/html');

      function getTextContent(label: string) {
        const element = Array.from(doc.querySelectorAll('p.Body b')).find(
          (b) => b.textContent.trim() === label
        );
        return element?.nextSibling?.textContent.trim();
      }

      const productDescription = doc.querySelector('p em')?.textContent || '';
const year = getTextContent("YEAR:");
      return {
        ...product,
        productDescription,
        brand: getTextContent("BRAND:"),
        model: getTextContent("MODEL:"),
        engine: getTextContent("ENGINE:"),
        // year: getTextContent("YEAR:"),
        fuelType: getTextContent("FUEL TYPE:"),
        transmission: getTextContent("TRANSMISSION:"),
        startYear: year?.split('-')[0],
        endYear: year?.split('-')[1],
      };
    });

    const filteredProducts = productsWithDetails;
    return { parts: filteredProducts, totalPages ,totalItems };
  } catch (error) {
    console.error('Error fetching vendor parts:', error);
    throw error;
  }
}

export async function fetchVendorStats(vendorId: string) {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    totalParts: sampleParts.filter(part => part.vendorId === vendorId).length,
    totalRevenue: 25000,
    monthlyRevenue: 4500,
    pendingOrders: 3
  };
}
export async function fetchVendorSummary() {
 try {
  const response = await apiClientVendor.get(`/reports/summary`);
  return response.data;
 } catch (error) {
  console.error('Error fetching vendor summary:', error);
  throw error;
 }
}

export async function fetchVendorSalesOverview() {
 try {
  const response = await apiClientVendor.get(`/reports/sales_overview`);
  return response.data;
 } catch (error) {
  console.error('Error fetching vendor sales overview:', error);
  throw error;
 }
}

export async function createPart(part: Omit<Part, 'id' | 'createdAt' | 'updatedAt'>) {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newPart: Part = {
    ...part,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  sampleParts.push(newPart);
  return newPart;
}

