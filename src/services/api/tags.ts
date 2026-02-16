const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const MAX_RETRIES = 3;

export async function fetchAllTags(page: number, retryCount = 0) {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/products/tags?per_page=100&page=${page}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`
      },
      cache: 'no-cache'
    });

    if (!response.ok) {
      if (retryCount < MAX_RETRIES && response.status >= 500) {
        await delay(Math.pow(2, retryCount) * 1000);
        return fetchAllTags(page, retryCount + 1);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const totalPages = parseInt(response.headers.get("X-WP-TotalPages") || "1", 10);
    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid response format: expected an array');
    }

    return {
      tags: data.map((tag: any) => ({
        value: tag.id,
        label: tag.name
      })),
      totalPages
    };
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      await delay(Math.pow(2, retryCount) * 1000);
      return fetchAllTags(page, retryCount + 1);
    }
    console.error('Error fetching tags:', error);
    return { tags: [], totalPages: 0 };
  }
}