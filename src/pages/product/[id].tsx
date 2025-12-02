import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Star, Check } from 'lucide-react';
import { Product } from '../../types';
import { sampleProducts, productVariants } from '../../Data/Product';

const ProductDetail: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<Product | null>(null);
  const [variants, setVariants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    // Find product in sample data
    const foundProduct = sampleProducts.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      // Get variants for this product
      const productVariantData =
  (productVariants as Record<string, any>)[id as string] || [];

      setVariants(productVariantData);
    } else {
      setError('Product not found');
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">😞</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">{error || 'The product you are looking for does not exist.'}</p>
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-gray-600 hover:text-primary-600 transition-colors duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Products
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden bg-white shadow-xl">
              <Image
                src={product.imageURL}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  product.category === 'electronics' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </span>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-2 text-sm text-gray-600">(4.9/5)</span>
                </div>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              {product.priceRange && (
                <div className="text-3xl font-bold text-primary-600 mb-6">
                  {product.priceRange}
                </div>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            {product.modelsSummary && (
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Available Models</h2>
                <p className="text-gray-600 text-lg">
                  {product.modelsSummary}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Variants Section */}
        {variants.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Models & Prices</h2>
              <p className="text-gray-600 text-lg">Choose from our range of models with different features and price points</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {variants.map((variant, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-primary-200 transform hover:-translate-y-1">
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {variant.name}
                    </h3>
                    
                    <div className="text-3xl font-bold text-primary-600 mb-6">
                      ₹{variant.price.toLocaleString()}
                    </div>
                    
                    {variant.features.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Features:</h4>
                        <ul className="space-y-2">
                          {variant.features.map((feature: string, featureIndex: number) => (
                            <li key={featureIndex} className="flex items-center text-gray-600">
                              <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Store Visit CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-primary-600 to-blue-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-32 h-32 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
            <div className="absolute bottom-4 right-4 w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Ready to Purchase?</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Visit our store to see these products in person and get expert advice from our knowledgeable staff.
            </p>
            
            <div className="text-center mb-8">
              <p className="text-lg text-primary-100">
                Visit our store to see these products in person and get expert advice from our knowledgeable staff.
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-lg text-primary-100">
                Contact us for more information about our products and services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;