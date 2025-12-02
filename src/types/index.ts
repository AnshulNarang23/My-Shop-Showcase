// Product types
export interface Product {
  id: string;
  name: string;
  category: 'electronics' | 'furniture';
  description: string;
  imageURL: string;
  priceRange?: string;
  modelsSummary?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  features: string[];
  imageURL: string;
  productId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Form types
export interface ProductFormData {
  name: string;
  category: 'electronics' | 'furniture';
  description: string;
  priceRange: string;
  modelsSummary: string;
  image: File | null;
}

export interface VariantFormData {
  name: string;
  price: number;
  features: string;
  image: File | null;
}

// Navigation types
export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  href: string;
}
