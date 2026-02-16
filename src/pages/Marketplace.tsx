import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import SearchFilters from '../components/marketplace/SearchFilters';
import ProductGrid from '../components/marketplace/ProductGrid';
import { useProductContext } from '../context/ProductContext';
import { useSearchContext } from '../context/SearchContext';
import Pagination from '../components/marketplace/Pagination';

export default function Marketplace() {
  const [videoError, setVideoError] = useState(false);
  const [paginationLoading, setPaginationLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { products, totalPages, loading: isLoading, fetchProducts, setLoading } = useProductContext();
  const { searchState, updateSearchState, restoreSearchState } = useSearchContext();
  const location = useLocation();
  
  // Use values from context
  const { currentPage, selectedCategory, itemsPerPage } = searchState;

  // Handle navigation state and restore search when coming back from product page
  const hasRestoredRef = useRef(false);
  useLayoutEffect(() => {
    if (hasRestoredRef.current) return;
    if (location.state?.restoreSearch && location.state?.searchState) {
      const savedSearchState = location.state.searchState;
      console.log('Restoring search state:', savedSearchState);
      
      // Restore the search state immediately
      restoreSearchState(savedSearchState);
      
      // If we already have saved products in state, skip refetch and stop loading
      if (Array.isArray(savedSearchState.products) && savedSearchState.products.length > 0) {
        setLoading(false);
      } else {
        // Fetch only if there are no saved products
        if (savedSearchState.selectedCategory) {
          console.log('Fetching products for restored category:', savedSearchState.selectedCategory);
          fetchProducts(savedSearchState.currentPage, savedSearchState.itemsPerPage, savedSearchState.selectedCategory);
        } else if (savedSearchState.searchTerm) {
          console.log('Fetching products for restored search term:', savedSearchState.searchTerm);
          fetchProducts(savedSearchState.currentPage, savedSearchState.itemsPerPage, undefined, undefined, savedSearchState.searchTerm);
        } else if (savedSearchState.mnfSearchTerm) {
          console.log('Fetching products for restored MNF search');
          fetchProducts(savedSearchState.currentPage, savedSearchState.itemsPerPage);
        }
      }
      
      // Clear the navigation state to prevent re-restoration
      window.history.replaceState({}, document.title);
      hasRestoredRef.current = true;
    }
  }, [location.state, restoreSearchState, fetchProducts, setLoading]);

  // Handle category changes and fetch products based on current context state
  useEffect(() => {
    if (selectedCategory !== undefined && selectedCategory !== 0) {
      console.log('Fetching products for category change:', selectedCategory);
      fetchProducts(currentPage, itemsPerPage, selectedCategory);
    }
  }, [currentPage, selectedCategory, fetchProducts, itemsPerPage]);

  const handlePageChange = useCallback(async (newPage: number) => {
    setPaginationLoading(true);
    updateSearchState({ currentPage: newPage });
    
    try {
      await fetchProducts(newPage, itemsPerPage, selectedCategory);
      // Scroll to top when page changes
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setPaginationLoading(false);
    }
  }, [updateSearchState, fetchProducts, selectedCategory, itemsPerPage]);

  // category change handled by SearchFilters via context

  const gridProducts = (searchState.products && searchState.products.length > 0) ? searchState.products : products;
  const showLoading = isLoading && !(searchState.products && searchState.products.length > 0);
  const gridTotalPages = (searchState.totalPages && searchState.totalPages > 0) ? searchState.totalPages : totalPages;

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-medium text-gray-900 dark:text-white">
        Selling used original car parts
      </h1>

      {/* Video Section */}
      <div className="w-full h-[200px] rounded-xl overflow-hidden metallic-card">
        {!videoError ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoError(true)}
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-car-engine-repair-2956/1080p.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1080"
              alt="Car Engine"
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      <SearchFilters />

      <ProductGrid products={gridProducts} isLoading={showLoading || paginationLoading} />

      {gridTotalPages > 1 && !showLoading && (
        <Pagination
          currentPage={currentPage}
          totalPages={gridTotalPages}
          onPageChange={handlePageChange}
          loading={paginationLoading}
        />
      )}
    </div>
  );
}