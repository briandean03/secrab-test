import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { LuShoppingCart, LuTruck, LuShield, LuArrowLeft, LuHeart } from 'react-icons/lu';
import { fetchProductById } from '../utils/api';
import ProductGallery from '../components/product/ProductGallery';
import ProductInfo from '../components/product/ProductInfo';
import VendorCard from '../components/product/VendorCard';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../context/WishlistContext';
import { useSearchContext } from '../context/SearchContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { productWarranty } from '../components/marketplace/ProductCard';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { searchState, updateSearchState } = useSearchContext();
  // Use values from context
  const { selectedBrand, selectedModel, selectedEngine, searchTerm, mnfSearchTerm, availableBrands, availableModels, availableEngines } = searchState;
console.log('product-details_page',selectedBrand, selectedModel, selectedEngine, searchTerm,mnfSearchTerm, availableBrands, availableModels, availableEngines)
  const { data:   product, isLoading } = useQuery(
    ['product', id],
    () => fetchProductById(id!),
    { enabled: !!id }
  );

  const handleBackToMarketplace = () => {
    // Navigate back to marketplace with current search state
    navigate('/', { 
      state: { 
        restoreSearch: true,
        searchState: searchState 
      } 
    });
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return <div>Product not found</div>;
  }

  const isWishlisted = isInWishlist(product.id);

  // Parse brand from product description
  const parser = new DOMParser();
  const doc = parser.parseFromString(product.short_description || '', 'text/html');
  const brandElement = Array.from(doc.querySelectorAll('p.Body b')).find(
    (b) => b?.textContent?.trim() === 'BRAND:'
  );
  const brand = brandElement?.nextSibling?.textContent?.trim() || '';

  // Get Vendor_ID from meta_data
  const vendorMetaId = product.meta_data?.find(meta => meta.key === 'Vendor_ID')?.value;
   const vendorId = product.attributes.find(attr => attr.name === 'Vendor_ID')?.options[0];
  const handleWishlistClick = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };
  // Get the product images as an array, splitting by comma if it's a string
  const productImagesRaw = product.meta_data.find((meta: any) => meta.key === 'product_images_url')?.value;
  const productImages = typeof productImagesRaw === 'string'
    ? productImagesRaw.split(',').map((url: string) => url.trim()).filter(Boolean)
    : Array.isArray(productImagesRaw)
      ? productImagesRaw
      : [];


  return (
    <div className="max-w-7xl mx-auto">
      <button 
        onClick={handleBackToMarketplace}
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <LuArrowLeft className="h-4 w-4 mr-2" />
        Back to Marketplace
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProductGallery images={productImages} />

        <div className="space-y-6">
          <ProductInfo product={product} />

          <div className="border-t border-b py-4 space-y-3">
            <div className="flex items-center text-sm text-gray-600">
              <LuTruck className="h-4 w-4 mr-2" />
              Shipping time varies. Same day delivery available for local in-stock items
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <LuShield className="h-4 w-4 mr-2" />
              {productWarranty(product?.tags)}-day return policy
            </div>
          </div>

          <div className="flex gap-4">
            <button
              disabled={product?.stock_status !== 'instock'}
              onClick={() => addToCart(product)}
              className="flex-1 flex items-center justify-center py-3 px-8 border border-transparent text-base font-medium rounded-md text-white bg-[#40E0D0] hover:bg-[#20B2AA] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <LuShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </button>

            <button
              onClick={handleWishlistClick}
              className={`px-4 rounded-md border transition-all duration-200 ${
                isWishlisted
                  ? 'bg-[#40E0D0] text-white border-[#40E0D0]'
                  : 'border-gray-300 text-gray-700 hover:border-[#40E0D0] hover:text-[#40E0D0]'
              }`}
            >
              <LuHeart className="h-5 w-5" />
            </button>
          </div>
          {
            product?.store && (
              <VendorCard
                vendorId={product.store.id}
                vendorCode={vendorId}
                brandName={brand}
                publishedDate={product.date_created}
                vendorMetaId={vendorMetaId}
              />
            )
          }
        </div>
      </div>
    </div>
  );
}