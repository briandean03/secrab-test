import { LuTrash2, LuArrowRight, LuUser } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/format';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="space-y-4">
        {console.log("items",items)}
        {items.map((item) => {
          const parser = new DOMParser();
          const doc = parser.parseFromString(item.short_description, 'text/html');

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

          const isInternationalDelivery = () => {
            const vendorId = item.attributes?.find(meta => meta.slug === 'Vendor_ID')?.options[0] || '';
            if (vendorId.startsWith('SSJ')) {
              return false;
            } else if (vendorId.startsWith('LTA')) {
              return true;
            }
            return false;
          };

              // Get the product images as an array, splitting by comma if it's a string
  const productImagesRaw = item.meta_data.find((meta: any) => meta.key === 'product_images_url')?.value;
  const productImages = typeof productImagesRaw === 'string'
    ? productImagesRaw.split(',').map((url: string) => url.trim()).filter(Boolean)
    : Array.isArray(productImagesRaw)
      ? productImagesRaw
      : [];

          return (
            <div
              key={item.id}
              className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm"
            >
              <img
                 src={productImages[0]}
                alt={item.name}
                className="w-24 h-24 object-cover rounded"
              />

              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-500">
                  {brand} {model} ({year})
                </p>
                <p className="text-sm text-gray-500">SKU: {item.sku}</p>
                <p className="text-sm text-gray-500">Weight: {item.weight} kg</p>
              </div>

              <div className="flex items-center space-x-4">
                <select
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  className="rounded border-gray-300"
                >
                  {[...Array(Math.min(item.stock_quantity, 10))].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>

                <div className="text-right">
                  <div className="font-medium text-gray-900">
                    {formatCurrency(item.price * item.quantity)}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <LuTrash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <div className="border-t pt-4 mt-8">
          <div className="flex justify-between text-lg font-medium text-gray-900">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>

          {user ? (
            <Link
              to="/checkout"
              className="mt-6 w-full flex items-center justify-center py-3 px-8 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Proceed to Checkout
              <LuArrowRight className="ml-2 h-5 w-5" />
            </Link>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="bg-yellow-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <LuUser className="h-5 w-5 text-yellow-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-yellow-800">
                      Sign in required
                    </h3>
                    <p className="mt-2 text-sm text-yellow-700">
                      Please sign in to proceed with checkout
                    </p>
                  </div>
                </div>
              </div>
              <Link
                to="/?auth=signin&redirect=/checkout"
                className="w-full flex items-center justify-center py-3 px-8 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Sign in to Checkout
                <LuArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}