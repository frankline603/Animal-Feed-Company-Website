# First Choice Mineral Feeds Ltd - Website

A comprehensive, farm-friendly website for First Choice Mineral Feeds Ltd, showcasing their animal feed products and services across Kenya.

## About First Choice Mineral Feeds Ltd

**Established:** 2017  
**Headquarters:** Factory in Kiganjo, Kenya  
**Coverage:** 8 outlets across Central Kenya with ambitions to serve the whole country  
**Specialization:** Comprehensive animal feeds and nutrition solutions

## Website Overview

This website presents a warm, engaging, and farm-friendly digital experience designed specifically for farmers. The design incorporates the company's brand colors (White, Green, Red, Cream, Brown) to create an authentic agricultural aesthetic that resonates with the farming community.

### Key Features

- **Comprehensive Product Catalog**: 80+ products across 9 categories
- **Interactive Navigation**: Smooth page transitions and scroll-to-top functionality
- **Responsive Design**: Optimized for desktop and mobile devices
- **Search Functionality**: Quick product search across all categories
- **Outlet Locator**: Information about all 8 retail locations
- **Educational Content**: Farming tips and success stories

## Pages

### Home Page
The main landing page featuring:
- Hero section with compelling call-to-action
- Why Choose First Choice section highlighting company values
- Product showcase preview
- Featured outlets
- Farmer success stories

### About Us
Comprehensive information about:
- Company history and mission
- Core values and commitments
- Quality assurance and certifications
- Team expertise
- Contact information

### Products Page
Complete product catalog organized into 9 categories:

1. **Cattle Feeds**
   - Dairy Meal 16%, 18%, 20%, 22%
   - Calf Pellet
   - Calf Starter
   - Heifer Grower Pellet
   - Beef Fattener Pellet
   - And more...

2. **Sheep & Goat Feeds**
   - Goat Dairy Meal
   - Sheep & Goat Pellet
   - Lamb & Kid Grower Pellet

3. **Poultry Feeds**
   - Layers Mash/Pellet
   - Chick Mash
   - Growers Mash/Pellet
   - Broiler Starter, Grower, Finisher
   - And more...

4. **Pig Feeds**
   - Sow & Weaner Meal
   - Porker Meal
   - Pig Grower Pellet

5. **Camel Feeds**
   - Camel Pellet

6. **Raw Materials**
   - Maize Germ
   - Wheat Bran
   - Wheat Pollard
   - Cotton Seed Cake
   - Sunflower Seed Cake
   - Soya
   - Lime
   - Salt

7. **Mineral Supplements**
   - Dairy Mineral
   - Calf Mineral
   - Sheep & Goat Mineral
   - Beef Cattle Mineral
   - Layers Mineral
   - And more...

8. **Forage**
   - Lucerne
   - Oats
   - Desmodium
   - Cattle Feed Pellet
   - Boma Rhodes

9. **Molasses**
   - Brix Molasses (79-83% sugar content)
   - Feed Grade Molasses

### Outlets Page
Detailed information about all 8 retail locations:
- Kiganjo Main Outlet
- Nyeri Town
- Othaya
- Karatina
- Nanyuki
- Nyahururu
- Mweiga
- Chaka

Each outlet listing includes:
- Full address
- Contact phone numbers
- Operating hours
- Google Maps integration (ready for implementation)

### Tips Page
Educational content featuring:
- Comprehensive feeding guides
- Animal health and nutrition tips
- Seasonal farming advice
- Best practices for different livestock types

## Technical Stack

### Core Technologies
- **React** - UI library for building interactive components
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling framework

### UI Components
- Custom component library built with shadcn/ui patterns
- Motion (Framer Motion) for smooth animations
- Lucide React for consistent iconography

### Key Libraries
- `motion/react` - Advanced animations and transitions
- `lucide-react` - Icon system
- Custom UI components in `/components/ui/`

## Project Structure

```
/
├── App.tsx                          # Main application component with routing
├── components/
│   ├── Header.tsx                   # Navigation header
│   ├── Hero.tsx                     # Home page hero section
│   ├── WhyFirstChoice.tsx          # Company values section
│   ├── ProductShowcase.tsx         # Featured products preview
│   ├── Outlets.tsx                  # Outlets preview on home page
│   ├── FarmerSuccessStory.tsx      # Customer testimonials
│   ├── Footer.tsx                   # Site footer
│   ├── AboutUs.tsx                  # About page component
│   ├── Products.tsx                 # Products catalog page
│   ├── CategoryProductsPage.tsx    # Individual category view
│   ├── OutletsPage.tsx             # Outlets page
│   ├── TipsPage.tsx                # Tips and advice page
│   ├── ScrollToTopButton.tsx       # Floating scroll-to-top button
│   └── ui/                          # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── badge.tsx
│       ├── input.tsx
│       └── ...
├── styles/
│   └── globals.css                  # Global styles and theme variables
└── README.md                        # This file
```

## Design System

### Color Palette
The design uses a carefully crafted farm-friendly color system based on the company logo:

- **Primary Green**: `#22c55e` - Fresh, natural, growth-oriented
- **Farm Cream**: `#f8f6f0` - Warm, welcoming background
- **Brown Tones**: `#a16207`, `#92400e` - Earthy, agricultural
- **Accent Gold**: `#f59e0b` - Premium quality indicator
- **Red**: `#dc2626` - Call-to-action and emphasis

### Typography
- Clean, readable fonts optimized for farmers
- Bold headings with subtle text shadows
- Enhanced line-height for readability
- Responsive font sizing

### Animation Philosophy
- Smooth, farm-inspired animations (crop growth, gentle floating)
- Logo animations including float, glow, sparkle effects
- Subtle hover effects on cards and buttons
- Page transition animations for better UX

## Navigation Flow

The site uses client-side routing managed through React state:

1. **Home** → Landing page with overview of all sections
2. **About Us** → Company information and contact details
3. **Products** → Main product catalog with search
4. **Category Pages** → Detailed view of products in each category
5. **Outlets** → Location information for all retail stores
6. **Tips** → Educational content for farmers

### Navigation Features
- Smooth scroll to top on page change
- Active page highlighting in header
- Breadcrumb-style navigation on category pages
- "Back to Products" buttons for easy navigation
- Mobile-responsive hamburger menu

## Key Components

### Header Component
- Logo with animated entrance effects
- Desktop navigation with hover effects
- Mobile-responsive menu
- Active page indication
- Smooth transitions

### Product Search
- Real-time search across all 80+ products
- Search by product name or description
- Results grouped by category
- Highlight matching terms
- Direct navigation to product category

### Product Cards
- High-quality product images
- Clear product names and descriptions
- Available package sizes
- Key features highlighted
- Hover effects for interactivity

### Outlet Cards
- Location name and full address
- Contact information
- Operating hours
- Visual consistency with brand colors
- Call-to-action buttons

## Recent Updates

### Navigation Cleanup (Latest)
- Removed duplicate "Visit Our Outlets" buttons in Products pages
- Single, prominent call-to-action button per section
- Fixed "EXPLORE OUR PRODUCTS" button navigation in ProductShowcase
- Added proper `onNavigate` prop functionality
- Improved user flow between pages

### Previous Enhancements
- Added comprehensive product catalog with 80+ products
- Implemented category-based product organization
- Created dedicated pages for About, Products, Outlets, and Tips
- Enhanced mobile responsiveness
- Added smooth scroll-to-top functionality
- Implemented search functionality across all products

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive breakpoints for tablets and phones

## Performance Optimizations

- Efficient React state management
- Lazy loading considerations for images
- Smooth CSS animations with GPU acceleration
- Optimized re-renders with proper component structure
- Minimal bundle size with tree-shaking

## Future Enhancement Opportunities

- **Backend Integration**: Connect to a CMS for easy product updates
- **E-commerce**: Add shopping cart and online ordering
- **Interactive Maps**: Google Maps integration for outlets
- **Blog Section**: Regular updates about farming and nutrition
- **Customer Portal**: Account management and order history
- **Multilingual Support**: Swahili translation for wider reach
- **Analytics**: Track user behavior and popular products
- **Live Chat**: Real-time customer support
- **Mobile App**: Native mobile application
- **API Integration**: Connect with inventory management system

## Development

### Getting Started
This project is built with Figma Make, a web application builder powered by React and Tailwind CSS.

### Code Organization
- Components are modular and reusable
- Consistent naming conventions
- TypeScript for type safety
- Props passed down from App.tsx for navigation

### Styling Approach
- Tailwind CSS v4 utility classes
- Custom CSS variables in globals.css
- Farm-friendly color palette
- Responsive design patterns
- Smooth animations and transitions

## Content Management

### Product Updates
Products are currently managed in the component files. To update:
1. Navigate to `/components/Products.tsx`
2. Find the `categories` array (around line 200+)
3. Add/edit products within category objects
4. Update product names, sizes, descriptions, and features

### Outlet Information
To update outlet information:
1. Open `/components/OutletsPage.tsx`
2. Locate the `outlets` array
3. Update addresses, phone numbers, or hours
4. Changes will reflect immediately

## Accessibility

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Sufficient color contrast ratios
- Focus indicators on interactive elements
- Alt text for images (ready for implementation)

## Contact Information

**First Choice Mineral Feeds Ltd**  
Factory: Kiganjo, Kenya  
Phone: [Contact numbers available on Outlets page]  
Email: [To be added]  
Website: [This website]

---

## License

© 2024 First Choice Mineral Feeds Ltd. All rights reserved.

---

**Built with care for farmers across Kenya 🌾**
