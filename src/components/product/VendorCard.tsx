import { useQuery } from 'react-query';
import { LuStar, LuPackage, LuCalendar } from 'react-icons/lu';
import { fetchVendorById } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';

interface Props {
  vendorId: string;
  brandName?: string;
  publishedDate?: string;
  vendorMetaId?: string;
}

// Brand logo mapping with correct URLs
const brandLogos: Record<string, string> = {
  'Toyota': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Toyota.png',
  'Honda': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Honda.png',
  'BMW': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/BMW.png',
  'Mercedes': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Mercedes.png',
  'Audi': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Audi.png',
  'Volkswagen': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Volkswagen.png',
  'Nissan': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Nissan.png',
  'Lexus': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Lexus.png',
  'Hyundai': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Hyundai.png',
  'Kia': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Kia.png',
  'Mitsubishi': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Mitsubishi.png',
  'Mazda': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Mazda.png',
  'Subaru': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Subaru.png',
  'Porsche': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Porsche.png',
  'Land Rover': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Land%20Rover.png',
  'Jaguar': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Jaguar.png',
  'Volvo': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Volvo.png',
  'Chevrolet': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Chevrolet.png',
  'Ford': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Ford.png',
  'Jeep': 'https://raw.githubusercontent.com/suhaibameenpk/car-maker-logos/main/Jeep.png'
};

export default function VendorCard({ vendorId, brandName, publishedDate, vendorMetaId, vendorCode }: Props) {
  const { data: vendor, isLoading } = useQuery(
    ['vendor', vendorId],
    () => fetchVendorById(vendorId),
    { enabled: !!vendorId }
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!vendor) {
    return null;
  }



  const brandLogo = vendor?.gravatar;

  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <div className="flex items-center">
        {brandLogo ? (
          <img
            src={brandLogo}
            alt={`${brandName} logo`}
            className="h-12 w-12 object-contain rounded-full"
          />
        ) : (
          <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
            <LuPackage className="h-6 w-6 text-gray-400" />
          </div>
        )}
        <div className="ml-4">
          {/* <h3 className="text-lg font-medium text-gray-900">{vendor?.store_name}</h3> */}
          <div className="flex items-center text-sm text-gray-500">
            <LuStar className="h-4 w-4 text-yellow-400 mr-1" />
            {Number(vendor?.rating?.rating).toFixed(1)} rating
          </div>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>
          Quality used genuine {brandName} parts from certified vendors
        </p>
      </div>

      <div className="mt-4 flex items-center text-sm text-gray-500">
        <LuCalendar className="h-4 w-4 mr-1" />
        Published {new Date(publishedDate || '').toLocaleDateString()}
        <span className="mx-2">•</span>
        <LuPackage className="h-4 w-4 mr-1" />
        Vendor ID {vendorCode || 'N/A'}
      </div>
    </div>
  );
}