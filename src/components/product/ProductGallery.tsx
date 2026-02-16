import { useState } from 'react';
import './ProductGallery.css';

interface Props {
  images: Array<{src: string}>;
}

export default function ProductGallery({ images }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [direction, setDirection] = useState('');

  // If no images are provided, show a placeholder
  if (!images || images.length === 0) {
    return (
      <div className="space-y-4">
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
          <div className="w-full h-[400px] bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400">No image available</span>
          </div>
        </div>
      </div>
    );
  }

  const handleImageChange = (index: number) => {
    setDirection(index > selectedImage ? 'slide-left' : 'slide-right');
    setSelectedImage(index);
  };

  // Ensure selectedImage is within bounds
  const safeSelectedImage = Math.min(selectedImage, images.length - 1);

  return (
    <div className="space-y-4">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
        <img
          src={images[safeSelectedImage]}
          alt="Product"
          className={`w-full h-[400px] object-center object-cover rounded-lg transition-transform duration-500 ${direction}`}
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => handleImageChange(index)}
              className={`relative aspect-w-1 aspect-h-1 ${
                safeSelectedImage === index ? 'ring-2 ring-blue-500 rounded-lg' : ''
              }`}
            >
              <img
                src={image}
                alt={`Product ${index + 1}`}
                className="w-full h-[100px] object-center object-cover rounded-lg"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}