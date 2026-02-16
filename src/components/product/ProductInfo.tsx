import { Part } from '../../types';
import { formatCurrency } from '../../utils/format';

interface Props {
  product: Part;
}

export default function ProductInfo({ product }: Props) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(product.short_description || '', 'text/html');

  function getTextContent(label: string) {
    const element = Array.from(doc.querySelectorAll('p.Body b')).find(
      (b) => b?.textContent?.trim() === label
    );
    return element?.nextSibling?.textContent?.trim();
  }

  const brand = getTextContent("BRAND:");
  const model = getTextContent("MODEL:");
  const engine = getTextContent("ENGINE:");
  const year = getTextContent("YEAR:");
  const fuelType = getTextContent("FUEL TYPE:");
  const transmission = getTextContent("TRANSMISSION:");

  const hasDiscount = true;
  const discountPercentage = 10;
  const strikePrice = Math.round(Number(product.price) * 1.1 * 100) / 100;

  // Get manufacturer numbers from meta_data
  const manufacturerNumber = product.attributes?.find(meta => meta.slug === 'MNF_ID')?.options[0] || '';
  const manufacturerNumber2 = product.attributes?.find(meta => meta.slug === 'MNF2_ID')?.options[0] || '';
  const manufacturerNumber3 = product.attributes?.find(meta => meta.slug === 'MNF3_ID')?.options[0] || '';

  // Get Vendor_ID from meta_data
  const vendorId = product.attributes?.find(meta => meta.slug === 'Vendor_ID')?.options[0] || '';

  // Calculate delivery time based on Vendor_ID prefix
  const getDeliveryTime = (vendorId: string) => {
    if (vendorId.startsWith('SSJ')) {
      return '1 - 2 days';
    } else if (vendorId.startsWith('LTA')) {
      return '4 - 6 days';
    }
    return 'Delivery time not available';
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{product.name}</h1>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(Number(product.price))}
          </span>
          {hasDiscount && (
            <>
              <span className="text-xl text-gray-500 line-through">
                {formatCurrency(Number(strikePrice))}
              </span>
              <span className="text-sm font-medium text-red-500">
                ({discountPercentage}% OFF)
              </span>
            </>
          )}
        </div>
        <span className={`${product?.stock_status == 'instock' ? 'bg-green-500 text-white px-3 py-[2px] rounded-full' : 'bg-red-500 text-white px-3 py-[2px] rounded-md'}`}>
          {product?.stock_status == 'instock' ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      <div className="space-y-2">
        <p className="text-gray-700 dark:text-gray-300">{product.description}</p>

        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-gray-500 dark:text-gray-400">Brand</dt>
            <dd className="font-medium text-gray-900 dark:text-white">
              <b>{brand}</b>
            </dd>
          </div>
          <div>
            <dt className="text-gray-500 dark:text-gray-400">Model</dt>
            <dd className="font-medium text-gray-900 dark:text-white">
              <b>{model}</b>
            </dd>
          </div>
          <div>
            <dt className="text-gray-500 dark:text-gray-400">Year</dt>
            <dd className="font-medium text-gray-900 dark:text-white">
              <b>{year}</b>
            </dd>
          </div>
          <div>
            <dt className="text-gray-500 dark:text-gray-400">Engine Type</dt>
            <dd className="font-medium text-gray-900 dark:text-white">
              <b>{engine}</b>
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-gray-500 dark:text-gray-400">Manufacturer Numbers</dt>
            <dd className="font-medium text-gray-900 dark:text-white space-y-1">
              {manufacturerNumber && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">MNF_ID:</span>{' '}
                  <b>{manufacturerNumber}</b>
                </div>
              )}
              {manufacturerNumber2 && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">MNF2_ID:</span>{' '}
                  <b>{manufacturerNumber2}</b>
                </div>
              )}
              {manufacturerNumber3 && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">MNF3_ID:</span>{' '}
                  <b>{manufacturerNumber3}</b>
                </div>
              )}
              {!manufacturerNumber && !manufacturerNumber2 && !manufacturerNumber3 && (
                <b>N/A</b>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500 dark:text-gray-400">SKU</dt>
            <dd className="font-medium text-gray-900 dark:text-white">
              <b>{product.sku}</b>
            </dd>
          </div>
          <div>
            <dt className="text-gray-500 dark:text-gray-400">Stock Quantity</dt>
            <dd className="font-medium text-gray-900 dark:text-white">
              <b>{product.stock_quantity}</b>
            </dd>
          </div>
          <div>
            <dt className="text-gray-500 dark:text-gray-400">Delivery Time</dt>
            <dd className="font-medium text-gray-900 dark:text-white">
              <b>{getDeliveryTime(vendorId)}</b>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}