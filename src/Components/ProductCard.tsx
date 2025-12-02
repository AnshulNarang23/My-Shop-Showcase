import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../types';
import { ArrowRight, Star, MapPin } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-primary-200 transform hover:-translate-y-2">
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.imageURL}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            product.category === 'electronics' 
              ? 'bg-blue-100 text-blue-800' 
              : 'bg-green-100 text-green-800'
          }`}>
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors duration-300">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        {product.priceRange && (
          <div className="text-primary-600 font-bold text-lg mb-3">
            {product.priceRange}
          </div>
        )}
        
        {product.modelsSummary && (
          <div className="flex items-center text-xs text-gray-500 mb-4">
            <Star className="w-4 h-4 text-yellow-400 mr-1" />
            <span>{product.modelsSummary}</span>
          </div>
        )}
        
        {/* CTA Section */}
        <div className="space-y-3">
          <Link
            href={`/product/${product.id}`}
            className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3 px-4 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 flex items-center justify-center group/btn"
          >
            View Models & Prices
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </Link>
          
          <div className="flex items-center justify-center text-xs text-gray-500">
            <MapPin className="w-3 h-3 mr-1" />
            <span>Visit our store to purchase</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;