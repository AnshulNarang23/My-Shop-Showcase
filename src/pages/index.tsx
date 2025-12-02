import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { Product } from '../types';
import { sampleProducts } from '../Data/Product';
import Navbar from '../Components/Navbar';
import Hero from '../Components/Hero';
import ProductCard from '../Components/ProductCard';
import Footer from '../Components/Footer';

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Scroll to top on page load/reload
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Simulate loading delay for better UX
    const timer = setTimeout(() => {
      setProducts(sampleProducts);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const electronicsProducts = products.filter(product => product.category === 'electronics');
  const furnitureProducts = products.filter(product => product.category === 'furniture');

  return (
    <>
      <Head>
        <title>My Shop - Premium Electronics & Furniture Store</title>
        <meta name="description" content="Discover quality electronics and furniture for your home and office. Premium products, competitive prices, and exceptional service. Visit our store today!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-white">
        <Navbar />
        
        <main>
          <Hero />
          
          {/* Electronics Section */}
          <section id="electronics" className="relative min-h-screen flex items-center justify-center py-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=1080&fit=crop"
                alt="Electronics Background"
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
                  Electronics
                </h2>
                <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                  Discover our range of premium electronics designed to enhance your lifestyle and make your home smarter
                </p>
              </div>
              
              {loading ? (
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {electronicsProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </section>
          
          {/* Furniture Section */}
          <section id="furniture" className="relative min-h-screen flex items-center justify-center py-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080&fit=crop"
                alt="Furniture Background"
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
                  Furniture
                </h2>
                <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                  Transform your space with our collection of elegant and functional furniture that combines style with comfort
                </p>
              </div>
              
              {loading ? (
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {furnitureProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Home;