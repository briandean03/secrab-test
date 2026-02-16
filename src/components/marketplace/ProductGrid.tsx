import React from 'react';
import { LuPackage } from 'react-icons/lu';
import { Part } from '../../types';
import ProductCard from './ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';

interface Props {
  products?: Part[];
  isLoading: boolean;
}

export default function ProductGrid({ products = [], isLoading }: Props) {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!products.length) {
    return (
      <div className="text-center py-12">
        <LuPackage className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600" />
        <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No products found</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Try adjusting your search filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}