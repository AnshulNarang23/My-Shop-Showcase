import { Product } from '../types';

// Modern product data with working image URLs from Unsplash
export const sampleProducts: Product[] = [
  // Electronics (10 items)
  {
    id: 'electronics-1',
    name: 'Smart Water Purifier',
    category: 'electronics',
    description: 'Advanced 7-stage RO water purification with UV sterilization, mineral enhancement, and smart monitoring.',
    imageURL: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=400&fit=crop',
    priceRange: '₹12,000 - ₹25,000',
    modelsSummary: '4 models available with different capacity and smart features'
  },
  {
    id: 'electronics-2',
    name: 'Premium Mixer Grinder',
    category: 'electronics',
    description: 'High-performance mixer grinder with 3 stainless steel jars, powerful motor, and advanced safety features.',
    imageURL: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop',
    priceRange: '₹4,500 - ₹12,000',
    modelsSummary: '6 models with varying jar sizes and motor power'
  },
  {
    id: 'electronics-3',
    name: 'Digital Air Fryer',
    category: 'electronics',
    description: 'Healthy cooking made easy with digital air fryer featuring multiple cooking modes and temperature control.',
    imageURL: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=400&fit=crop',
    priceRange: '₹6,000 - ₹18,000',
    modelsSummary: '5 models with different capacity and features'
  },
  {
    id: 'electronics-4',
    name: 'Tower Air Cooler',
    category: 'electronics',
    description: 'Energy-efficient tower air cooler with 3-speed control, honeycomb cooling pads, and remote control.',
    imageURL: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=500&h=400&fit=crop',
    priceRange: '₹8,000 - ₹22,000',
    modelsSummary: '7 models for different room sizes'
  },
  {
    id: 'electronics-5',
    name: 'Front Load Washing Machine',
    category: 'electronics',
    description: 'Fully automatic front-load washing machine with advanced wash programs, energy efficiency, and smart features.',
    imageURL: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop',
    priceRange: '₹25,000 - ₹55,000',
    modelsSummary: '10 models with varying capacity and features'
  },
  {
    id: 'electronics-6',
    name: 'Frost-Free Refrigerator',
    category: 'electronics',
    description: 'Double door refrigerator with frost-free technology, energy-efficient cooling, and smart temperature control.',
    imageURL: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&h=400&fit=crop',
    priceRange: '₹35,000 - ₹75,000',
    modelsSummary: '12 models with different capacity and features'
  },
  {
    id: 'electronics-7',
    name: 'Convection Microwave',
    category: 'electronics',
    description: 'Convection microwave oven with grill function, multiple cooking modes, and digital display.',
    imageURL: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=400&fit=crop',
    priceRange: '₹12,000 - ₹35,000',
    modelsSummary: '6 models with varying capacity and features'
  },
  {
    id: 'electronics-8',
    name: '4K Smart TV',
    category: 'electronics',
    description: '4K Ultra HD Smart TV with Android TV, voice control, and premium display technology.',
    imageURL: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=400&fit=crop',
    priceRange: '₹35,000 - ₹1,20,000',
    modelsSummary: '15 models in different screen sizes'
  },
  {
    id: 'electronics-9',
    name: 'Smart Ceiling Fan',
    category: 'electronics',
    description: 'Energy-efficient ceiling fan with remote control, LED light option, and smart home integration.',
    imageURL: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=400&fit=crop',
    priceRange: '₹3,500 - ₹8,500',
    modelsSummary: '8 models with different blade sizes and features'
  },
  {
    id: 'electronics-10',
    name: 'Instant Water Heater',
    category: 'electronics',
    description: 'Instant water heater with safety features, energy-efficient heating technology, and temperature control.',
    imageURL: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=400&fit=crop',
    priceRange: '₹5,000 - ₹15,000',
    modelsSummary: '5 models with different capacity and features'
  },
  // Furniture (10 items)
  {
    id: 'furniture-1',
    name: 'Modern Sofa Set',
    category: 'furniture',
    description: 'Contemporary 3+2+1 sofa set with premium fabric upholstery, wooden frame, and ergonomic design.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹45,000 - ₹1,20,000',
    modelsSummary: '8 designs available in different colors and sizes'
  },
  {
    id: 'furniture-2',
    name: 'Solid Wood Dining Table',
    category: 'furniture',
    description: 'Handcrafted solid wood dining table with 6 chairs, perfect for family gatherings and dinner parties.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹25,000 - ₹65,000',
    modelsSummary: '5 models with different seating capacity'
  },
  {
    id: 'furniture-3',
    name: 'Ergonomic Office Chair',
    category: 'furniture',
    description: 'Premium ergonomic office chair with lumbar support, adjustable height, and breathable mesh design.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹8,000 - ₹25,000',
    modelsSummary: '6 models with different features and materials'
  },
  {
    id: 'furniture-4',
    name: 'King Size Bed Frame',
    category: 'furniture',
    description: 'Premium king-size bed frame with storage drawers, upholstered headboard, and modern design.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹22,000 - ₹55,000',
    modelsSummary: '8 models in different sizes and finishes'
  },
  {
    id: 'furniture-5',
    name: 'Walk-in Wardrobe',
    category: 'furniture',
    description: 'Spacious 4-door wardrobe with mirror, internal organization, and premium wood finish.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹35,000 - ₹85,000',
    modelsSummary: '10 models with different configurations'
  },
  {
    id: 'furniture-6',
    name: 'Modern TV Unit',
    category: 'furniture',
    description: 'Contemporary TV unit with storage cabinets, cable management, and premium wood finish.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹15,000 - ₹45,000',
    modelsSummary: '7 models with different sizes and features'
  },
  {
    id: 'furniture-7',
    name: '5-Tier Bookshelf',
    category: 'furniture',
    description: 'Modern 5-tier bookshelf with adjustable shelves, premium wood construction, and elegant design.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹8,000 - ₹25,000',
    modelsSummary: '5 models with different heights and configurations'
  },
  {
    id: 'furniture-8',
    name: 'Glass Coffee Table',
    category: 'furniture',
    description: 'Elegant glass top coffee table with wooden base, storage shelf, and modern minimalist design.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹12,000 - ₹35,000',
    modelsSummary: '6 models with different materials and sizes'
  },
  {
    id: 'furniture-9',
    name: 'Premium Recliner Chair',
    category: 'furniture',
    description: 'Luxury leather recliner chair with footrest, adjustable positions, and premium comfort features.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹25,000 - ₹65,000',
    modelsSummary: '5 models with different features and materials'
  },
  {
    id: 'furniture-10',
    name: 'Executive Study Desk',
    category: 'furniture',
    description: 'Professional study desk with drawers, cable management system, and ergonomic design.',
    imageURL: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    priceRange: '₹15,000 - ₹40,000',
    modelsSummary: '6 models with different sizes and features'
  }
];

// Product variants/models data
export const productVariants = {
  'electronics-1': [
    { name: 'Basic Model', price: 12000, features: ['7-stage filtration', 'UV sterilization', 'Basic monitoring'] },
    { name: 'Smart Model', price: 18000, features: ['7-stage filtration', 'UV sterilization', 'Smart monitoring', 'App control'] },
    { name: 'Premium Model', price: 25000, features: ['7-stage filtration', 'UV sterilization', 'Smart monitoring', 'App control', 'Mineral enhancement'] }
  ],
  'electronics-2': [
    { name: '500W Model', price: 4500, features: ['500W motor', '3 jars', 'Safety features'] },
    { name: '750W Model', price: 6500, features: ['750W motor', '3 jars', 'Safety features', 'Overload protection'] },
    { name: '1000W Model', price: 12000, features: ['1000W motor', '3 jars', 'Safety features', 'Overload protection', 'Digital display'] }
  ],
  'electronics-3': [
    { name: '3L Model', price: 6000, features: ['3L capacity', 'Digital display', 'Temperature control'] },
    { name: '5L Model', price: 9000, features: ['5L capacity', 'Digital display', 'Temperature control', 'Timer function'] },
    { name: '8L Model', price: 18000, features: ['8L capacity', 'Digital display', 'Temperature control', 'Timer function', 'Smart features'] }
  ],
  'electronics-4': [
    { name: 'Small Room', price: 8000, features: ['Suitable for 100 sq ft', '3-speed control', 'Remote control'] },
    { name: 'Medium Room', price: 12000, features: ['Suitable for 200 sq ft', '3-speed control', 'Remote control', 'Timer function'] },
    { name: 'Large Room', price: 22000, features: ['Suitable for 300 sq ft', '3-speed control', 'Remote control', 'Timer function', 'Smart features'] }
  ],
  'electronics-5': [
    { name: '6kg Model', price: 25000, features: ['6kg capacity', 'Front load', 'Energy efficient'] },
    { name: '8kg Model', price: 35000, features: ['8kg capacity', 'Front load', 'Energy efficient', 'Smart features'] },
    { name: '10kg Model', price: 55000, features: ['10kg capacity', 'Front load', 'Energy efficient', 'Smart features', 'WiFi connectivity'] }
  ],
  'electronics-6': [
    { name: '250L Model', price: 35000, features: ['250L capacity', 'Frost-free', 'Energy efficient'] },
    { name: '300L Model', price: 45000, features: ['300L capacity', 'Frost-free', 'Energy efficient', 'Smart cooling'] },
    { name: '400L Model', price: 75000, features: ['400L capacity', 'Frost-free', 'Energy efficient', 'Smart cooling', 'WiFi connectivity'] }
  ],
  'electronics-7': [
    { name: '20L Model', price: 12000, features: ['20L capacity', 'Convection', 'Grill function'] },
    { name: '25L Model', price: 18000, features: ['25L capacity', 'Convection', 'Grill function', 'Digital display'] },
    { name: '30L Model', price: 35000, features: ['30L capacity', 'Convection', 'Grill function', 'Digital display', 'Smart features'] }
  ],
  'electronics-8': [
    { name: '43 inch', price: 35000, features: ['43 inch display', '4K resolution', 'Smart TV'] },
    { name: '55 inch', price: 65000, features: ['55 inch display', '4K resolution', 'Smart TV', 'HDR support'] },
    { name: '65 inch', price: 120000, features: ['65 inch display', '4K resolution', 'Smart TV', 'HDR support', 'Premium audio'] }
  ],
  'electronics-9': [
    { name: '48 inch', price: 3500, features: ['48 inch blades', 'Remote control', 'LED light'] },
    { name: '52 inch', price: 5500, features: ['52 inch blades', 'Remote control', 'LED light', 'Timer function'] },
    { name: '56 inch', price: 8500, features: ['56 inch blades', 'Remote control', 'LED light', 'Timer function', 'Smart features'] }
  ],
  'electronics-10': [
    { name: '3L Model', price: 5000, features: ['3L capacity', 'Instant heating', 'Safety features'] },
    { name: '6L Model', price: 8000, features: ['6L capacity', 'Instant heating', 'Safety features', 'Temperature control'] },
    { name: '10L Model', price: 15000, features: ['10L capacity', 'Instant heating', 'Safety features', 'Temperature control', 'Smart features'] }
  ],
  'furniture-1': [
    { name: '3+2+1 Set', price: 45000, features: ['3+2+1 configuration', 'Premium fabric', 'Wooden frame'] },
    { name: 'L-Shaped Set', price: 75000, features: ['L-shaped configuration', 'Premium fabric', 'Wooden frame', 'Storage space'] },
    { name: 'Sectional Set', price: 120000, features: ['Modular sectional', 'Premium fabric', 'Wooden frame', 'Storage space', 'Reclining seats'] }
  ],
  'furniture-2': [
    { name: '4 Seater', price: 25000, features: ['4 chairs', 'Solid wood', 'Handcrafted'] },
    { name: '6 Seater', price: 40000, features: ['6 chairs', 'Solid wood', 'Handcrafted', 'Storage space'] },
    { name: '8 Seater', price: 65000, features: ['8 chairs', 'Solid wood', 'Handcrafted', 'Storage space', 'Premium finish'] }
  ],
  'furniture-3': [
    { name: 'Basic Model', price: 8000, features: ['Lumbar support', 'Adjustable height', 'Mesh back'] },
    { name: 'Premium Model', price: 15000, features: ['Lumbar support', 'Adjustable height', 'Mesh back', 'Armrests'] },
    { name: 'Executive Model', price: 25000, features: ['Lumbar support', 'Adjustable height', 'Mesh back', 'Armrests', 'Headrest'] }
  ],
  'furniture-4': [
    { name: 'Queen Size', price: 22000, features: ['Queen size', 'Storage drawers', 'Upholstered headboard'] },
    { name: 'King Size', price: 35000, features: ['King size', 'Storage drawers', 'Upholstered headboard', 'Side tables'] },
    { name: 'Super King', price: 55000, features: ['Super king size', 'Storage drawers', 'Upholstered headboard', 'Side tables', 'Premium finish'] }
  ],
  'furniture-5': [
    { name: '3 Door', price: 35000, features: ['3 doors', 'Mirror', 'Basic organization'] },
    { name: '4 Door', price: 55000, features: ['4 doors', 'Mirror', 'Advanced organization', 'Drawers'] },
    { name: '6 Door', price: 85000, features: ['6 doors', 'Mirror', 'Advanced organization', 'Drawers', 'Premium finish'] }
  ],
  'furniture-6': [
    { name: 'Basic Unit', price: 15000, features: ['TV space', 'Storage cabinets', 'Cable management'] },
    { name: 'Premium Unit', price: 28000, features: ['TV space', 'Storage cabinets', 'Cable management', 'LED lighting'] },
    { name: 'Luxury Unit', price: 45000, features: ['TV space', 'Storage cabinets', 'Cable management', 'LED lighting', 'Premium finish'] }
  ],
  'furniture-7': [
    { name: '3 Tier', price: 8000, features: ['3 tiers', 'Adjustable shelves', 'Wood construction'] },
    { name: '5 Tier', price: 15000, features: ['5 tiers', 'Adjustable shelves', 'Wood construction', 'Drawers'] },
    { name: '7 Tier', price: 25000, features: ['7 tiers', 'Adjustable shelves', 'Wood construction', 'Drawers', 'Premium finish'] }
  ],
  'furniture-8': [
    { name: 'Small Table', price: 12000, features: ['Small size', 'Glass top', 'Wooden base'] },
    { name: 'Medium Table', price: 20000, features: ['Medium size', 'Glass top', 'Wooden base', 'Storage shelf'] },
    { name: 'Large Table', price: 35000, features: ['Large size', 'Glass top', 'Wooden base', 'Storage shelf', 'Premium finish'] }
  ],
  'furniture-9': [
    { name: 'Basic Recliner', price: 25000, features: ['Leather upholstery', 'Footrest', 'Basic adjustment'] },
    { name: 'Premium Recliner', price: 40000, features: ['Premium leather', 'Footrest', 'Multiple positions', 'Massage function'] },
    { name: 'Luxury Recliner', price: 65000, features: ['Luxury leather', 'Footrest', 'Multiple positions', 'Massage function', 'Heating'] }
  ],
  'furniture-10': [
    { name: 'Basic Desk', price: 15000, features: ['Basic drawers', 'Cable management', 'Wood construction'] },
    { name: 'Premium Desk', price: 25000, features: ['Multiple drawers', 'Cable management', 'Wood construction', 'LED lighting'] },
    { name: 'Executive Desk', price: 40000, features: ['Multiple drawers', 'Cable management', 'Wood construction', 'LED lighting', 'Premium finish'] }
  ]
};