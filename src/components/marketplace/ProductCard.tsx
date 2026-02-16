import { Link } from 'react-router-dom';
import { LuTag, LuShoppingCart, LuPercent, LuShield, LuCircleAlert, LuHeart } from 'react-icons/lu';
import { Part } from '../../types';
import { formatCurrency } from '../../utils/format';
import { getWarrantyDays, formatWarrantyPeriod } from '../../utils/warranty';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../context/WishlistContext';

interface Props {
  product: Part;
}

export const productWarranty = (data: any) => {
  const warrantyTag = data?.find((tag: any) => tag?.slug?.includes('warranty'));
  const warrantyDays = warrantyTag ? parseInt(warrantyTag?.name?.split(' ')[0], 10) : 0;
  return warrantyDays;
};

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const hasDiscount = true;
  const warrantyDays = getWarrantyDays(product.category, product.condition);
  const showWarranty = warrantyDays > 0;
  const isWishlisted = isInWishlist(product.id);

  const parser = new DOMParser();
  const doc = parser.parseFromString(product.short_description, 'text/html');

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
  const fuelType = getTextContent("FUEL TYPE:");
  const transmission = getTextContent("TRANSMISSION:");

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const discountPercentage = 10;
  const strikePrice = Math.round(Number(product.price) * 1.1 * 100) / 100;

    // Get the product images as an array, splitting by comma if it's a string
  const productImagesRaw = product.meta_data.find((meta: any) => meta.key === 'product_images_url')?.value;
  const productImages = typeof productImagesRaw === 'string'
    ? productImagesRaw.split(',').map((url: string) => url.trim()).filter(Boolean)
    : Array.isArray(productImagesRaw)
      ? productImagesRaw
      : [];

  return (
    <div className="group metallic-card rounded-xl overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-w-16 aspect-h-9 bg-gray-100 dark:bg-gray-900 relative">
          {product?.stock_status !== 'instock' && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-medium flex items-center">
              <LuCircleAlert className="h-3 w-3 mr-1" />
              Out of Stock
            </div>
          )}
          <img
            src={productImages[0]}
            alt={product.name}
            className="w-full h-[230px] object-cover"
          />
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-medium flex items-center">
              {discountPercentage}% OFF
            </div>
          )}
          <button
            onClick={handleWishlistClick}
            className={`absolute top-2 left-2 p-2 rounded-full transition-all duration-200 ${
              isWishlisted
                ? 'bg-[#40E0D0] text-white'
                : 'bg-white/80 text-gray-600 hover:bg-[#40E0D0] hover:text-white'
            }`}
          >
            <LuHeart className="h-5 w-5" />
          </button>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <Link to={`/product/${product.id}`} className="block flex-1">
            <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-[#40E0D0] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <span className="flex items-center text-sm font-medium text-[#40E0D0] bg-[#40E0D0]/10 px-2 py-1 rounded-full ml-2">
            <LuTag className="h-3 w-3 mr-1" />
            {product.condition}
          </span>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          <p>{brand} {model} ({year})</p>
          <p className="text-xs opacity-75">SKU: {product.sku}</p>
          <p className="text-xs opacity-75">Weight: {product.weight} kg</p>
          {productWarranty(product?.tags) > 0 && (
            <p className="flex items-center text-xs text-emerald-600 dark:text-emerald-400 mt-1">
              <LuShield className="h-3 w-3 mr-1" />
              {formatWarrantyPeriod(productWarranty(product?.tags))} warranty
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                {formatCurrency(Number(product.price))}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-500 line-through">
                  {formatCurrency(Number(strikePrice))}
                </span>
              )}
            </div>
          </div>
          <button
            disabled={product?.stock_status !== 'instock'}
            onClick={() => addToCart(product)}
            className={`metallic-button p-2 cursor-pointer rounded-full transition-colors ${
              product?.stock_status === 'instock'
                ? 'hover:text-[#40E0D0]'
                : 'hover:text-red-500'
            }`}
          >
            <LuShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}