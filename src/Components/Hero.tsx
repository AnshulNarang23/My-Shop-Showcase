import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star, MapPin, Clock, Shield } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-primary-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-green-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - content */}
          <div className="text-center lg:text-left">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Discover Quality
                  <span className="block bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">
                    Electronics & Furniture
                  </span>
                </h1>
                
                <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Transform your home and office with our premium collection. 
                  Quality products, competitive prices, and exceptional service.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="#electronics"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-2xl hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Explore Electronics
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
                <Link
                  href="#furniture"
                  className="group inline-flex items-center justify-center px-8 py-4 border-2 border-primary-600 text-primary-600 font-semibold rounded-2xl hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                >
                  Browse Furniture
                </Link>
              </div>
              
              {/* Trust indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
                <div className="flex items-center justify-center lg:justify-start space-x-3 text-gray-600">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">4.9/5</div>
                    <div className="text-sm">Customer Rating</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-center lg:justify-start space-x-3 text-gray-600">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">1000+</div>
                    <div className="text-sm">Happy Customers</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-center lg:justify-start space-x-3 text-gray-600">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">10+</div>
                    <div className="text-sm">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - visual elements */}
          <div className="hidden lg:block relative">
            <div className="relative">
              {/* Main showcase circle */}
              <div className="w-96 h-96 bg-gradient-to-br from-primary-100 to-blue-100 rounded-full flex items-center justify-center shadow-2xl">
                <div className="w-80 h-80 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary-600 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">MS</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">My Shop</h3>
                    <p className="text-gray-600">Electronics & Furniture</p>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                <Star className="w-8 h-8 text-white" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center shadow-lg animate-bounce animation-delay-1000">
                <MapPin className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;