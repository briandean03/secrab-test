import { CategoryType } from '../../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const MAX_RETRIES = 3;
const API_BASE_URL = import.meta.env.VITE_API_URL;
export async function fetchCategories(retryCount = 0): Promise<CategoryType[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/products/categories?parent=0&per_page=100&page=1 `, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`
      },
      cache: 'no-cache'
    });

    if (!response.ok) {
      if (retryCount < MAX_RETRIES && response.status >= 500) {
        await delay(Math.pow(2, retryCount) * 1000);
        return fetchCategories(retryCount + 1);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid response format: expected an array');
    }

    return data.map((category: any) => ({
      value: category.id,
      label: category.name
    }));
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      await delay(Math.pow(2, retryCount) * 1000);
      return fetchCategories(retryCount + 1);
    }
    console.error('Error fetching categories:', error);
    return [];
  }
}

export async function fetchSubCategories(id: number, retryCount = 0): Promise<CategoryType[]> {
  if (!id) return [];
  console.log("hello_02")

  try {
    const response = await fetch(`${API_BASE_URL}/products/categories?parent=${id}&per_page=100&page=1`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`
      },
      cache: 'no-cache'
    });

    if (!response.ok) {
      if (retryCount < MAX_RETRIES && response.status >= 500) {
        await delay(Math.pow(2, retryCount) * 1000);
        return fetchSubCategories(id, retryCount + 1);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid response format: expected an array');
    }

    return data.map((subcategory: any) => ({
      value: subcategory.id,
      label: subcategory.name
    }));
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      await delay(Math.pow(2, retryCount) * 1000);
      return fetchSubCategories(id, retryCount + 1);
    }
    console.error('Error fetching subcategories:', error);
    return [];
  }
}

export async function fetchSubSubCategories(id: number, retryCount = 0): Promise<CategoryType[]> {
  if (!id) return [];
  console.log("hello_03")
  try {
    const response = await fetch(`${API_BASE_URL}/products/categories?parent=${id}&per_page=100&page=1`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`
      },
      cache: 'no-cache'
    });

    if (!response.ok) {
      if (retryCount < MAX_RETRIES && response.status >= 500) {
        await delay(Math.pow(2, retryCount) * 1000);
        return fetchSubSubCategories(id, retryCount + 1);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid response format: expected an array');
    }

    return data.map((subcategory: any) => ({
      value: subcategory.id,
      label: subcategory.name
    }));
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      await delay(Math.pow(2, retryCount) * 1000);
      return fetchSubSubCategories(id, retryCount + 1);
    }
    console.error('Error fetching sub-subcategories:', error);
    return [];
  }
}