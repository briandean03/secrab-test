import { useState, useEffect, useCallback } from 'react';
import { LuShuffle } from "react-icons/lu";

interface Props {
  onVerify: (isVerified: boolean) => void;
}

// Define verification images with their categories
const verificationData = [
  { id: 1, category: 'car', url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=150&h=150&fit=crop' },
  { id: 2, category: 'car', url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=150&h=150&fit=crop' },
  { id: 3, category: 'car', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=150&h=150&fit=crop' },
  { id: 4, category: 'building', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&h=150&fit=crop' },
  { id: 5, category: 'building', url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=150&h=150&fit=crop' },
  { id: 6, category: 'tree', url: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=150&h=150&fit=crop' },
  { id: 7, category: 'tree', url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=150&h=150&fit=crop' },
  { id: 8, category: 'food', url: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=150&h=150&fit=crop' },
  { id: 9, category: 'food', url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=150&h=150&fit=crop' }
];

export default function ImageVerification({ onVerify }: Props) {
  const [images, setImages] = useState<typeof verificationData>([]);
  const [targetCategory, setTargetCategory] = useState('');
  const [selectedImages, setSelectedImages] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);

  const checkVerification = useCallback((selection: number[]) => {
    const selectedCategories = selection.map(id =>
      images.find(img => img.id === id)?.category
    );

    const isCorrect = selectedCategories.every(cat => cat === targetCategory) &&
      images.filter(img => img.category === targetCategory)
        .every(img => selection.includes(img.id));

    return isCorrect;
  }, [images, targetCategory]);

  const shuffleImages = useCallback(() => {
    const shuffled = [...verificationData].sort(() => Math.random() - 0.5);
    const categories = [...new Set(shuffled.map(img => img.category))];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const selectedImages = shuffled.slice(0, 6);

    setImages(selectedImages);
    setTargetCategory(randomCategory);
    setSelectedImages([]);
    setAttempts(prev => prev + 1);
    onVerify(false);
  }, [onVerify]);

  useEffect(() => {
    shuffleImages();
  }, [shuffleImages]);

  const handleImageClick = (imageId: number) => {
    const newSelection = selectedImages.includes(imageId)
      ? selectedImages.filter(id => id !== imageId)
      : [...selectedImages, imageId];

    setSelectedImages(newSelection);
    onVerify(checkVerification(newSelection));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Select all images containing a <span className="font-bold">{targetCategory}</span>
        </p>
        <button
          type="button"
          onClick={shuffleImages}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          title="Try different images"
        >
          <LuShuffle className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {images.map((image) => (
          <button
            key={image.id}
            type="button"
            onClick={() => handleImageClick(image.id)}
            className={`relative aspect-square overflow-hidden rounded-lg transition-all ${
              selectedImages.includes(image.id)
                ? 'ring-2 ring-[#40E0D0] ring-offset-2'
                : 'hover:opacity-90'
            }`}
          >
            <img
              src={image.url}
              alt=""
              className="w-full h-full object-cover"
            />
            {selectedImages.includes(image.id) && (
              <div className="absolute inset-0 bg-[#40E0D0]/20 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white rounded-full bg-[#40E0D0]" />
              </div>
            )}
          </button>
        ))}
      </div>

      {attempts > 2 && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Having trouble? Click the shuffle button to try different images.
        </p>
      )}
    </div>
  );
}