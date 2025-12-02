# My Shop Showcase

A modern Next.js TypeScript website showcasing electronics and furniture products with Firebase integration for content management.

## Features

- **Modern Design**: Clean, responsive UI built with Tailwind CSS
- **Product Showcase**: Electronics and furniture sections with full-screen backgrounds
- **Product Details**: Dynamic product pages with variant management
- **Admin Panel**: Firebase-powered CMS for managing products and variants
- **Smooth Animations**: GSAP-powered navbar animations
- **Mobile-First**: Responsive design with mobile hamburger menu
- **Firebase Integration**: Firestore for data, Storage for images, Auth for admin access

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Animations**: GSAP
- **Icons**: Lucide React
- **Backend**: Firebase (Firestore, Storage, Auth)
- **Images**: Next.js Image optimization

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation with GSAP animation
│   ├── Hero.tsx        # Hero section
│   ├── ProductCard.tsx # Product display card
│   └── Footer.tsx      # Footer with contact info
├── pages/              # Next.js pages
│   ├── index.tsx       # Home page
│   ├── admin.tsx       # Admin panel
│   └── product/[id].tsx # Dynamic product pages
├── firebase/           # Firebase configuration
│   └── config.ts       # Firebase setup
├── types/              # TypeScript type definitions
│   └── index.ts        # Product and form types
├── Data/               # Sample data
│   └── Product.ts      # Local product dataset
└── styles/             # Global styles
    └── globals.css     # Tailwind and custom CSS
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Configuration

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable the following services:
   - **Authentication** (Email/Password)
   - **Firestore Database**
   - **Storage**
3. Copy your Firebase config and replace the placeholders in `src/firebase/config.ts`:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### 3. Firebase Security Rules

**Firestore Rules** (for production):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products collection - read for all, write for authenticated users
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
      
      // Variants subcollection
      match /variants/{variantId} {
        allow read: if true;
        allow write: if request.auth != null;
      }
    }
  }
}
```

**Storage Rules** (for production):
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 4. Image Setup

Create the following directory structure and add your images:

```
public/
├── Images/
│   ├── Logo.png                    # Navbar logo
│   ├── ElectronicsBg.jpg          # Electronics section background
│   ├── FurnitureBg.jpg            # Furniture section background
│   └── products/                  # Product images
│       ├── ro_water_purifier.png
│       ├── mixer_grinder.png
│       ├── air_fryer.png
│       ├── air_cooler.png
│       ├── washing_machine.png
│       ├── fridge.png
│       ├── microwave.png
│       ├── tv.png
│       ├── fan.png
│       ├── water_heater.png
│       ├── sofa.png
│       ├── dining_table.png
│       ├── office_chair.png
│       ├── bed_frame.png
│       ├── wardrobe.png
│       ├── tv_unit.png
│       ├── bookshelf.png
│       ├── coffee_table.png
│       ├── recliner.png
│       └── study_desk.png
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Usage

### Admin Panel

1. Navigate to `/admin`
2. Create an admin account using Firebase Authentication
3. Add products with images (uploaded to Firebase Storage)
4. Manage product variants
5. Edit or delete existing products

### Product Management

- **Products**: Each product has a name, category, description, price range, and image
- **Variants**: Each product can have multiple variants with different prices and features
- **Images**: All images are stored in Firebase Storage with public URLs

### Local Data Fallback

If Firebase is not configured or unavailable, the app will use the local dataset in `src/Data/Product.ts` with 20 sample products.

## Deployment

### Netlify Deployment

1. Build the project:
```bash
npm run build
```

2. Deploy the `out` folder to Netlify
3. Configure environment variables if needed
4. Update Firebase security rules for production

### Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Features Overview

### Navigation
- Fixed navbar with logo and smooth scroll navigation
- Mobile hamburger menu with text labels
- GSAP animation on navbar mount
- Desktop icons only, mobile shows icons + text

### Product Sections
- Full-screen background images with dark overlays
- Responsive product grid (1-3 columns based on screen size)
- Product cards with hover effects and smooth transitions

### Product Details
- Dynamic routing for individual products
- Real-time variant updates from Firestore
- Image optimization with Next.js Image component
- Contact CTAs for inquiries

### Admin Panel
- Firebase Authentication for secure access
- Product and variant management
- Image upload to Firebase Storage
- Real-time data synchronization

## Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/styles/globals.css` for global styles
- Component-specific styles use Tailwind classes

### Content
- Update product data in `src/Data/Product.ts`
- Modify contact information in `src/components/Footer.tsx`
- Change hero content in `src/components/Hero.tsx`

### Firebase
- Adjust security rules based on your requirements
- Configure Storage rules for image access
- Set up proper authentication methods

## Troubleshooting

### Common Issues

1. **Firebase Connection**: Ensure your Firebase config is correct and services are enabled
2. **Image Loading**: Check that images exist in the correct `public/Images/` directories
3. **Build Errors**: Run `npm run lint` to check for TypeScript errors
4. **Admin Access**: Make sure Firebase Authentication is properly configured

### Development Tips

- Use browser dev tools to inspect Firebase requests
- Check Firebase Console for authentication and database logs
- Test responsive design on different screen sizes
- Verify image optimization in production builds

## License

This project is for demonstration purposes. Please ensure you have proper licenses for any commercial use.