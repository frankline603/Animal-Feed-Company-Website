import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Package, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductShowcaseProps {
  onNavigate: (page: string) => void;
}

export function ProductShowcase({ onNavigate }: ProductShowcaseProps) {
  const productCategories = [
    {
      name: "Cattle Feeds",
      description: "Complete nutrition solutions for dairy cows, beef cattle, and calves. Including dairy meal, cattle fattener, calf starter, and specialized feeds.",
      productCount: "5+ Products",
      image: "https://images.unsplash.com/photo-1706383832009-2608356db39d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGNhdHRsZSUyMGdyYXppbmd8ZW58MXx8fHwxNzYzNzI3NjUxfDA&ixlib=rb-4.1.0&q=30&w=400",
      color: "green"
    },
    {
      name: "Sheep & Goat Feeds",
      description: "Specialized feeds designed for optimal growth and milk production in sheep and goats. Formulated for Central Kenya's climate.",
      productCount: "Multiple Varieties",
      image: "https://images.unsplash.com/photo-1650563123832-0f74ee223d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGVlcCUyMGdvYXRzJTIwZmxvY2t8ZW58MXx8fHwxNzYzNzI3NjUxfDA&ixlib=rb-4.1.0&q=30&w=400",
      color: "blue"
    },
    {
      name: "Poultry Feeds",
      description: "Complete feed range for all poultry stages - from chick mash to layer feeds, including broiler starters, growers, and Kienyeji varieties.",
      productCount: "7+ Products",
      image: "https://images.unsplash.com/photo-1723625449724-b756a2bac3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VucyUyMHBvdWx0cnklMjBmYXJtfGVufDF8fHx8MTc2MzcyNzY1Mnww&ixlib=rb-4.1.0&q=30&w=400",
      color: "orange"
    },
    {
      name: "Pig Feeds",
      description: "Nutritionally balanced feeds for all pig growth stages. From starter feeds to fattening formulas for optimal weight gain and health.",
      productCount: "Multiple Varieties",
      image: "https://images.unsplash.com/photo-1616109259043-fd30a7663a5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWclMjBmYXJtfGVufDF8fHx8MTc2NDA1NDU3M3ww&ixlib=rb-4.1.0&q=30&w=400",
      color: "pink"
    },
    {
      name: "Camel Feeds",
      description: "Specialized nutrition for camels adapted to Kenya's semi-arid regions. Formulated for milk production and optimal health.",
      productCount: "Specialized Range",
      image: "https://images.unsplash.com/photo-1542319216-d78d9d2c79f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lbCUyMGxpdmVzdG9ja3xlbnwxfHx8fDE3NjQwOTc0MDd8MA&ixlib=rb-4.1.0&q=30&w=400",
      color: "amber"
    },
    {
      name: "Raw Materials & Ingredients",
      description: "High-quality raw materials including maize germ, wheat bran, soya meal, sunflower cake, and other essential feed ingredients.",
      productCount: "14+ Ingredients",
      image: "https://images.unsplash.com/photo-1696023012728-78080d30ca7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JuJTIwbWFpemUlMjBncmFpbnxlbnwxfHx8fDE3NjM3Mjc2NTJ8MA&ixlib=rb-4.1.0&q=30&w=400",
      color: "yellow"
    },
    {
      name: "Mineral Supplements & Additives",
      description: "Essential mineral supplements and licks for enhanced livestock health. Including high phosphorus, feed lime, and specialized mineral blocks.",
      productCount: "8+ Supplements",
      image: "https://images.unsplash.com/photo-1704650312022-ed1a76dbed1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lcmFsJTIwc3VwcGxlbWVudCUyMHBvd2RlcnxlbnwxfHx8fDE3NjM3Mjc2NTN8MA&ixlib=rb-4.1.0&q=30&w=400",
      color: "purple"
    },
    {
      name: "Forage & Roughages",
      description: "Quality forage solutions including lucern bales, hay bales, silage, and wheat straw for proper livestock nutrition balance.",
      productCount: "6+ Options",
      image: "https://images.unsplash.com/photo-1589043769462-655e6bffa381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXklMjBiYWxlcyUyMGZpZWxkfGVufDF8fHx8MTc2MzcyNzY1M3ww&ixlib=rb-4.1.0&q=30&w=400",
      color: "emerald"
    },
    {
      name: "Molasses Products",
      description: "Premium molasses products for feed enhancement and palatability improvement. Available in plain and feed-grade varieties.",
      productCount: "2+ Varieties",
      image: "https://images.unsplash.com/photo-1618513965492-badaf6cbdfed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2xhc3NlcyUyMHN1Z2FyJTIwY3JvcHxlbnwxfHx8fDE3NTYyMDI4OTB8MA&ixlib=rb-4.1.0&q=30&w=400",
      color: "amber"
    }
  ];

  return (
    <section id="products" className="bg-sunrise py-16 lg:py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-farm-pattern opacity-20"></div>
      
      {/* Decorative farm elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-20 text-4xl opacity-10 animate-gentle-float">🚜</div>
        <div className="absolute bottom-32 right-16 text-3xl opacity-15 animate-gentle-float" style={{animationDelay: '1.5s'}}>🌾</div>
        <div className="absolute top-1/3 right-1/3 text-2xl opacity-10 animate-gentle-float" style={{animationDelay: '3s'}}>🐄</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          {/* Section badge */}
          <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-sm border-2 border-orange-200 rounded-full px-6 py-3 mb-8 shadow-farm-soft">
            <Package className="w-5 h-5 text-orange-600" />
            <span className="font-semibold text-orange-800">Complete Product Range</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl mb-6 text-gradient-earth">
            OUR PRODUCT CATEGORIES
          </h2>
          
          <p className="text-gray-700 text-xl max-w-3xl mx-auto mb-8">
            <span className="font-semibold text-brown-800">9 specialized categories</span> covering all your livestock nutrition needs - from feeds to supplements and raw materials.
          </p>

          {/* Key benefits */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-green-100 border-2 border-green-300 px-6 py-3 rounded-full shadow-sm hover-grow">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-green-600" />
                <span className="text-green-800 font-semibold">Scientifically Formulated</span>
              </div>
            </div>
            <div className="bg-blue-100 border-2 border-blue-300 px-6 py-3 rounded-full shadow-sm hover-grow">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-blue-600" />
                <span className="text-blue-800 font-semibold">Multiple Sizes Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {productCategories.map((category, index) => (
            <div key={index} className="card-farm-featured hover-farm-lift animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
              <CardContent className="p-0">
                <div className="aspect-[4/3] overflow-hidden rounded-t-xl relative">
                  {/* Real livestock/feed image */}
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  
                  {/* Dark overlay for better text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10"></div>
                  
                  {/* Product count badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                      {category.productCount}
                    </span>
                  </div>

                  {/* Bottom gradient overlay */}
                  <div className="absolute bottom-0 left-0 right-0 z-15 bg-gradient-to-t from-black/70 to-transparent h-24"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 hover:text-[var(--farm-green)] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {category.description}
                  </p>
                </div>
              </CardContent>
            </div>
          ))}
        </div>
        
        {/* Bottom call-to-action - Simplified */}
        <div className="text-center">
          <Button 
            onClick={() => onNavigate('products')}
            className="btn-farm-primary px-10 py-4 text-lg shadow-farm-glow"
          >
            🌟 EXPLORE OUR PRODUCTS
          </Button>
          
          <p className="text-gray-600 mt-4 text-lg">
            Visit any of our 8 outlets across Central Kenya to see our complete product range
          </p>
        </div>
      </div>
    </section>
  );
}