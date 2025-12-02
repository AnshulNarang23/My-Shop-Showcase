import React from 'react';
import { AlarmClock, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary-600 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Store Information */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">My Shop</h3>
              <p className="text-gray-300 text-sm">Premium Electronics & Furniture Store</p>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-300 text-sm leading-relaxed">
                We are a trusted retailer specializing in premium electronics and furniture. 
                With over 10 years of experience, we provide quality products, competitive prices, 
                and exceptional customer service.
              </p>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Business Hours</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <AlarmClock className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">
                    <span className="font-medium">Monday - Saturday:</span><br />
                    9:00 AM - 8:00 PM
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <AlarmClock className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">
                    <span className="font-medium">Sunday:</span><br />
                    10:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary-900/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">Visit Our Store</h4>
              <p className="text-gray-300 text-sm mb-3">
                Experience our products in person. Our knowledgeable staff will help you find the perfect solution.
              </p>
            </div>
          </div>

          {/* About Us */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">About Us</h3>
            
            <div className="space-y-4">
              <p className="text-gray-300 text-sm leading-relaxed">
                We are a trusted retailer specializing in premium electronics and furniture. 
                With over 10 years of experience, we provide quality products, competitive prices, 
                and exceptional customer service.
              </p>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                Our commitment to quality and customer satisfaction has made us a preferred choice 
                for thousands of customers across the region.
              </p>
            </div>
          </div>

          {/* Social Media & Contact */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Connect With Us</h3>
            
            <div className="space-y-4">
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com/yourstore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200 p-2 rounded-lg hover:bg-gray-800"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-5 h-5" />
                  <span className="text-sm">Instagram</span>
                </a>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-4">
                <h4 className="font-semibold text-white mb-2">Why Choose Us?</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Quality guaranteed products</li>
                  <li>• Competitive pricing</li>
                  <li>• Expert consultation</li>
                  <li>• After-sales support</li>
                  <li>• Free delivery & installation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 My Shop. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;