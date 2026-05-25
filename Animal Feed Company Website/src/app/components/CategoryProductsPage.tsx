import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";
import { productCategories } from "./Products";
import { 
  ChevronDown, 
  Package, 
  Star, 
  Zap,
  Award,
  Truck,
  ArrowLeft,
  Phone,
  Clock
} from "lucide-react";

interface CategoryProductsPageProps {
  categoryId: string;
  onNavigate: (page: string) => void;
}

export function CategoryProductsPage({ categoryId, onNavigate }: CategoryProductsPageProps) {
  const category = productCategories.find(c => c.id === categoryId);
  
  if (!category) {
    return null;
  }

  const [selectedProduct, setSelectedProduct] = useState<{
    name: string;
    description: string;
    sizes: string[];
    features: string[];
    categoryColor: string;
  } | null>(null);

  // Get image URL based on size
  const getSizeImage = (size: string) => {
    if (size.includes("50KG") || size === "50KG") {
      return "https://images.unsplash.com/photo-1675735989549-917643fa6b2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltYWwlMjBmZWVkJTIwYmFnJTIwNTBrZ3xlbnwxfHx8fDE3NjQxODcyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("20KG") || size === "20KG" || size === "40KG") {
      return "https://images.unsplash.com/photo-1738104646339-a1f14405775b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZWVkJTIwc2FjayUyMHBhY2thZ2V8ZW58MXx8fHwxNzY0MTg3MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("10KG") || size === "10KG") {
      return "https://images.unsplash.com/photo-1690983326555-8b8e27843a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFpbiUyMGJhZyUyMGJ1cmxhcHxlbnwxfHx8fDE3NjQxODcyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("Bale") || size.includes("bale")) {
      return "https://images.unsplash.com/photo-1647470234219-d5dfe144e29a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXklMjBiYWxlJTIwZmFybXxlbnwxfHx8fDE3NjQxODcyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("L") || size.includes("60KG") || size.includes("30KG")) {
      return "https://images.unsplash.com/photo-1534604249772-be041aca80c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWNrZXQlMjBjb250YWluZXIlMjBmZWVkfGVufDF8fHx8MTc2NDE4NzIwNXww&ixlib=rb-4.1.0&q=80&w=1080";
    }
    return "https://images.unsplash.com/photo-1675735989549-917643fa6b2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltYWwlMjBmZWVkJTIwYmFnJTIwNTBrZ3xlbnwxfHx8fDE3NjQxODcyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080";
  };

  return (
    <div className="min-h-screen bg-field-gradient py-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <div className="mb-8">
          <Button 
            onClick={() => onNavigate('products')}
            className="btn-farm-secondary hover-farm-lift"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to All Products
          </Button>
        </div>

        {/* Category Header with Image */}
        <Card className="card-farm overflow-hidden mb-12">
          <div className="relative h-80 md:h-96">
            <ImageWithFallback
              src={category.image}
              alt={category.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent`}></div>
            <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-3 bg-gradient-to-r ${category.color} rounded-full shadow-lg`}>
                  {category.icon}
                </div>
                <Badge className="bg-white/25 text-white border-white/40 px-3 py-1">
                  {category.products.length} Products
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 drop-shadow-lg">
                {category.title}
              </h1>
              <p className="text-white/95 text-xl drop-shadow-md max-w-3xl mb-6">
                {category.description}
              </p>
              
              {/* Scroll Indicator */}
              <div 
                className="flex items-center gap-2 text-white/90 cursor-pointer hover:text-white transition-colors"
                onClick={() => {
                  window.scrollBy({
                    top: window.innerHeight * 0.7,
                    behavior: 'smooth'
                  });
                }}
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="w-6 h-6" />
                </motion.div>
                <span className="text-sm font-medium drop-shadow-md">
                  Scroll to view all products
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Products Grid */}
        {category.products.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className="card-farm cursor-pointer overflow-hidden h-full border-2 border-transparent hover:border-[var(--farm-green)] transition-all duration-300" 
                  onClick={() => setSelectedProduct({
                    name: product.name,
                    description: product.description,
                    sizes: product.sizes,
                    features: product.features,
                    categoryColor: category.color
                  })}
                >
                  <div className="relative aspect-[3/4] overflow-hidden group/card">
                    <ImageWithFallback
                      src={getSizeImage(product.sizes[0])}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-85 transition-opacity"></div>
                    
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <h3 className="text-lg font-bold mb-3">
                        {product.name}
                      </h3>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {product.sizes.slice(0, 3).map((size, sizeIndex) => (
                          <Badge 
                            key={sizeIndex} 
                            className="bg-white/30 text-white border-white/40 text-xs"
                          >
                            {size}
                          </Badge>
                        ))}
                        {product.sizes.length > 3 && (
                          <Badge className="bg-[var(--farm-green)] text-white text-xs">
                            +{product.sizes.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-base font-bold bg-white/30 px-4 py-2 rounded-full border border-white/40 group-hover/card:bg-[var(--farm-green)] group-hover/card:border-[var(--farm-green)] transition-all duration-300 shadow-lg">
                        <span>👉 View Details</span>
                        <ChevronDown className="w-5 h-5 rotate-[-90deg] group-hover/card:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 px-6 bg-gradient-to-br from-[var(--farm-cream)] to-white rounded-2xl">
            <div className="max-w-md mx-auto">
              <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-[var(--farm-gold)] to-[var(--farm-brown)] rounded-full flex items-center justify-center">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[var(--farm-earth)] mb-2">
                Coming Soon
              </h3>
              <p className="text-[var(--farm-earth)] mb-4 leading-relaxed text-sm">
                We're developing specialized products for this category. Contact us for current availability and custom formulations.
              </p>
              <Button className="btn-farm-primary hover-farm-lift">
                <Phone className="w-4 h-4 mr-2" />
                Contact for Availability
              </Button>
            </div>
          </div>
        )}

        {/* Contact Section */}
        <Card className="card-farm-featured mt-12 text-center">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-[var(--farm-green-dark)] mb-4">
              Need Custom Feed Solutions?
            </h3>
            <p className="text-[var(--farm-earth)] mb-6 max-w-2xl mx-auto">
              Our expert nutritionists can help you create custom feed formulations 
              tailored to your specific livestock needs and farming conditions across Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onNavigate('outlets')}
                className="btn-farm-primary hover-farm-lift"
              >
                <Truck className="w-5 h-5 mr-2" />
                Visit Our Outlets
                <ChevronDown className="w-5 h-5 ml-2 rotate-[-90deg]" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product Details Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-[95vw] lg:max-w-[85vw] max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl md:text-3xl text-[var(--farm-green-dark)] flex items-center gap-3">
                  <Package className="w-8 h-8" />
                  {selectedProduct.name}
                </DialogTitle>
                <DialogDescription className="text-base mt-2">
                  {selectedProduct.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* All Available Sizes with Bouncing Animation */}
                <div>
                  <h3 className="text-lg font-semibold text-[var(--farm-earth)] mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[var(--farm-green)]" />
                    Available Package Sizes
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                      {selectedProduct.sizes.map((size, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 50 }}
                          animate={{ 
                            opacity: 1, 
                            y: 0,
                            transition: {
                              delay: index * 0.1,
                              duration: 0.5,
                              ease: "easeOut"
                            }
                          }}
                          whileHover={{ 
                            scale: 1.15,
                            rotate: [0, -5, 5, -5, 0],
                            transition: { duration: 0.5 },
                            zIndex: 10
                          }}
                          className="relative"
                        >
                          <motion.div
                            animate={{
                              y: [0, -20, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatType: "loop",
                              ease: "easeInOut",
                              delay: index * 0.2
                            }}
                          >
                            <Card className="card-farm overflow-visible hover-farm-lift cursor-pointer border-2 border-transparent hover:border-[var(--farm-green)] hover:shadow-2xl transition-all duration-300">
                              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${selectedProduct.categoryColor}`}></div>
                              <CardContent className="p-6">
                                <div className="aspect-[4/5] mb-4 rounded-lg overflow-visible shadow-lg group relative z-0 hover:z-50">
                                  <ImageWithFallback
                                    src={getSizeImage(size)}
                                    alt={`${selectedProduct.name} - ${size}`}
                                    className="w-full h-full object-cover rounded-lg"
                                  />
                                </div>
                                <div className="text-center">
                                  <Badge className="bg-[var(--farm-green)] text-white px-4 py-2 text-base">
                                    {size}
                                  </Badge>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h3 className="text-lg font-semibold text-[var(--farm-earth)] mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-[var(--farm-green)]" />
                    Key Features & Benefits
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProduct.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 bg-[var(--farm-cream)]/50 p-3 rounded-lg"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--farm-green)] flex items-center justify-center">
                          <Star className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-[var(--farm-earth)]">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-6 border-t">
                  <Button 
                    className="w-full btn-farm-primary hover-farm-lift text-lg py-6"
                    onClick={() => {
                      setSelectedProduct(null);
                      onNavigate('outlets');
                    }}
                  >
                    <Truck className="w-5 h-5 mr-2" />
                    Visit Our Outlets to Place Your Order
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}