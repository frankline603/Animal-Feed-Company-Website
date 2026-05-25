import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { motion, AnimatePresence } from "motion/react";
import { 
  Package, 
  Star, 
  Award,
  Shield,
  Heart,
  Activity,
  Truck,
  ArrowRight,
  Phone,
  Clock,
  Search,
  X,
  ChevronDown,
  Zap
} from "lucide-react";

interface ProductsProps {
  onNavigate: (page: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

interface Product {
  name: string;
  sizes: string[];
  description: string;
  features: string[];
}

interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: JSX.Element;
  color: string;
  products: Product[];
}

export function Products({ onNavigate, onSelectCategory }: ProductsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Array<Product & { categoryTitle: string; categoryColor: string; categoryId: string }>>([]);
  const [selectedProduct, setSelectedProduct] = useState<{
    name: string;
    description: string;
    sizes: string[];
    features: string[];
    categoryColor: string;
    categoryTitle: string;
  } | null>(null);

  const productCategories: Category[] = [
    {
      id: "cattle",
      title: "Cattle Feeds",
      description: "Premium nutrition for dairy and beef cattle",
      image: "https://images.unsplash.com/photo-1706383832009-2608356db39d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGNhdHRsZSUyMGdyYXppbmd8ZW58MXx8fHwxNzYzNzI3NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: <Activity className="w-6 h-6" />,
      color: "from-green-500 to-emerald-600",
      products: [
        {
          name: "Cattle Fattener",
          sizes: ["50KG", "20KG", "10KG"],
          description: "High-energy feed for beef cattle weight gain and finishing",
          features: ["Fast Weight Gain", "High Energy Density", "Improved Marbling"]
        },
        {
          name: "Dairy Meal",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Complete nutrition for lactating dairy cows",
          features: ["Increased Milk Production", "Better Milk Quality", "Enhanced Palatability"]
        },
        {
          name: "Bull Meal",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Specialized nutrition for breeding bulls and beef cattle",
          features: ["Muscle Development", "Breeding Performance", "Optimal Body Condition"]
        },
        {
          name: "Calf Meal",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Nutritious feed for growing calves",
          features: ["Growth Support", "Easy Digestion", "Strong Development"]
        },
        {
          name: "Calf Starter",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Early nutrition for young calves transitioning from milk",
          features: ["Smooth Transition", "Digestive Health", "Immune Support"]
        }
      ]
    },
    {
      id: "sheep-goat",
      title: "Sheep & Goat Feeds",
      description: "Specialized nutrition for small ruminants",
      image: "https://images.unsplash.com/photo-1650563123832-0f74ee223d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGVlcCUyMGdvYXRzJTIwZmxvY2t8ZW58MXx8fHwxNzYzNzI3NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: <Heart className="w-6 h-6" />,
      color: "from-amber-500 to-orange-600",
      products: [
        {
          name: "Sheep & Goat Feed",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Complete balanced nutrition for sheep and goats of all ages",
          features: ["Balanced Minerals", "High Palatability", "Improved Reproduction", "Enhanced Growth"]
        }
      ]
    },
    {
      id: "poultry",
      title: "Poultry Feeds",
      description: "Complete nutrition for all poultry types",
      image: "https://images.unsplash.com/photo-1723625449724-b756a2bac3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VucyUyMHBvdWx0cnklMjBmYXJtfGVufDF8fHx8MTc2MzcyNzY1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      icon: <Package className="w-6 h-6" />,
      color: "from-red-500 to-pink-600",
      products: [
        {
          name: "Chick Mash",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Starter feed for day-old chicks up to 8 weeks",
          features: ["High Protein", "Easy Digestion", "Fast Growth", "Disease Resistance"]
        },
        {
          name: "Growers Mash",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Growth feed for pullets from 8-18 weeks",
          features: ["Balanced Growth", "Bone Development", "Feather Formation", "Preparation for Laying"]
        },
        {
          name: "Layers Mash",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Complete feed for laying hens producing eggs",
          features: ["High Calcium", "Consistent Laying", "Strong Egg Shells", "Quality Eggs"]
        },
        {
          name: "Kienyeji Mash",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Natural feed for indigenous free-range chickens",
          features: ["Local Adaptation", "Natural Ingredients", "Improved Hardiness", "Enhanced Flavor"]
        },
        {
          name: "Kienyeji Finisher",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Finishing feed for indigenous chickens ready for market",
          features: ["Weight Optimization", "Meat Quality", "Natural Growth", "Market Ready"]
        },
        {
          name: "Broiler Starter",
          sizes: ["50KG", "20KG", "10KG"],
          description: "High-protein starter feed for broiler chickens",
          features: ["22% Protein", "Rapid Growth", "Strong Development", "Feed Efficiency"]
        },
        {
          name: "Broiler Finisher",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Finishing feed for market-ready broiler chickens",
          features: ["High Energy", "Weight Gain", "Meat Quality", "Cost Effective"]
        }
      ]
    },
    {
      id: "pig",
      title: "Pig Feeds",
      description: "Specialized nutrition for swine production",
      image: "https://images.unsplash.com/photo-1712732249476-83f7568a0b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWdzJTIwZmFybSUyMGxpdmVzdG9ja3xlbnwxfHx8fDE3NTYyMDI4OTB8MA&ixlib=rb-4.1.0&q=30&w=200",
      icon: <Shield className="w-6 h-6" />,
      color: "from-pink-500 to-rose-600",
      products: [
        {
          name: "Pig Finisher",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Final stage feed for market-ready pigs",
          features: ["Lean Meat Production", "Optimal Weight Gain", "Feed Efficiency", "Market Weight"]
        },
        {
          name: "Sow and Weaner",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Specialized feed for breeding sows and weaned piglets",
          features: ["Reproductive Health", "Milk Production", "Piglet Survival", "Healthy Weaning"]
        }
      ]
    },
    {
      id: "raw-materials",
      title: "Raw Materials & Ingredients",
      description: "Quality ingredients for feed mixing and supplementation",
      image: "https://images.unsplash.com/photo-1731361151020-43043b939fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JuJTIwZ3JhaW4lMjBoYXJ2ZXN0fGVufDF8fHx8MTc1NjIwMjg5MHww&ixlib=rb-4.1.0&q=30&w=200",
      icon: <Package className="w-6 h-6" />,
      color: "from-yellow-600 to-orange-500",
      products: [
        {
          name: "Maize Germ",
          sizes: ["50KG", "40KG"],
          description: "High-energy maize by-product rich in oil and protein",
          features: ["High Fat Content", "Energy Dense", "Palatability", "Natural Source"]
        },
        {
          name: "Wheat Bran",
          sizes: ["50KG", "40KG"],
          description: "Fiber-rich wheat by-product for ruminant nutrition",
          features: ["High Fiber", "Bulk Provider", "Digestive Health", "Cost Effective"]
        },
        {
          name: "Pollard",
          sizes: ["50KG", "40KG"],
          description: "Fine wheat milling by-product with moderate protein",
          features: ["Moderate Protein", "Good Palatability", "Energy Source", "Bulk Feed"]
        },
        {
          name: "Njenga",
          sizes: ["50KG"],
          description: "Local feed ingredient popular in Kenyan livestock nutrition",
          features: ["Local Adaptation", "Cost Effective", "Good Palatability", "Traditional Use"]
        },
        {
          name: "Soya Meal",
          sizes: ["50KG"],
          description: "High-quality protein source from soybean processing",
          features: ["High Protein", "Complete Amino Acids", "Excellent Digestibility", "Growth Promoter"]
        },
        {
          name: "Sunflower Cake",
          sizes: ["50KG"],
          description: "Protein-rich sunflower seed by-product",
          features: ["Quality Protein", "Good Palatability", "Lysine Rich", "Natural Source"]
        },
        {
          name: "Soya MDOC Meal",
          sizes: ["50KG"],
          description: "Modified soya meal with enhanced nutritional profile",
          features: ["Enhanced Nutrition", "Improved Digestibility", "Balanced Amino Acids", "Premium Quality"]
        },
        {
          name: "Cotton Cake",
          sizes: ["50KG"],
          description: "Protein supplement from cotton seed processing",
          features: ["High Protein", "Cost Effective", "Good Amino Acids", "Energy Source"]
        },
        {
          name: "Canola",
          sizes: ["50KG"],
          description: "High-quality canola seed meal with excellent protein",
          features: ["Premium Protein", "Low Fiber", "Good Palatability", "Balanced Nutrition"]
        },
        {
          name: "Groundnut Meal",
          sizes: ["50KG"],
          description: "Protein-rich groundnut processing by-product",
          features: ["High Protein", "Good Taste", "Natural Source", "Energy Rich"]
        },
        {
          name: "Fish Meal",
          sizes: ["50KG"],
          description: "Premium protein source from fish processing",
          features: ["Complete Amino Acids", "High Digestibility", "Growth Promoter", "Premium Quality"]
        },
        {
          name: "Ochong'a",
          sizes: ["50KG"],
          description: "Traditional Kenyan feed ingredient for livestock",
          features: ["Local Favorite", "Natural Source", "Good Palatability", "Traditional Use"]
        }
      ]
    },
    {
      id: "mineral-supplements",
      title: "Mineral Supplements & Additives",
      description: "Essential minerals and supplements for livestock health",
      image: "https://images.unsplash.com/photo-1699027833343-668341021344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lcmFsJTIwc3VwcGxlbWVudHMlMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NTYyMDI4OTB8MA&ixlib=rb-4.1.0&q=30&w=200",
      icon: <Star className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-600",
      products: [
        {
          name: "High Phosphorus",
          sizes: ["50KG"],
          description: "High phosphorus mineral supplement for bone development",
          features: ["Bone Strength", "Mineral Balance", "Growth Support", "Reproductive Health"]
        },
        {
          name: "Beef Mineral Lick",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Complete mineral supplement specifically for beef cattle",
          features: ["Trace Elements", "Appetite Stimulant", "Health Maintenance", "Growth Support"]
        },
        {
          name: "Sheep & Goat Lick",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Specialized mineral lick for small ruminants",
          features: ["Small Ruminant Specific", "Reproductive Health", "Wool/Hair Quality", "Disease Prevention"]
        },
        {
          name: "Feed Lime",
          sizes: ["50KG"],
          description: "Calcium supplement to improve feed quality and pH",
          features: ["pH Balance", "Calcium Source", "Feed Quality", "Digestive Health"]
        },
        {
          name: "Mineral Protein Drought Lick",
          sizes: ["50KG", "20KG", "10KG"],
          description: "Specialized supplement for drought conditions",
          features: ["Drought Survival", "Protein Supplement", "Stress Relief", "Emergency Nutrition"]
        },
        {
          name: "High Phosphorus P12 Concentrate",
          sizes: ["50KG"],
          description: "Concentrated phosphorus supplement for enhanced bone development",
          features: ["12% Phosphorus", "Concentrated Formula", "Bone Development", "Reproductive Health"]
        },
        {
          name: "Coarse Salt",
          sizes: ["50KG"],
          description: "Essential sodium chloride for livestock hydration and health",
          features: ["Hydration Balance", "Appetite Stimulant", "Essential Minerals", "Daily Requirement"]
        },
        {
          name: "Magadi Coarse Salt",
          sizes: ["50KG"],
          description: "Premium quality salt from Lake Magadi for livestock",
          features: ["Natural Source", "High Purity", "Trace Minerals", "Premium Quality"]
        }
      ]
    },
    {
      id: "forage",
      title: "Forage & Roughages",
      description: "Quality roughage for ruminant nutrition and bedding",
      image: "https://images.unsplash.com/photo-1695862984074-46ef1a4c32e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXklMjBmb3JhZ2UlMjBmYXJtaW5nfGVufDF8fHx8MTc1NjIwMjg5MHww&ixlib=rb-4.1.0&q=30&w=200",
      icon: <Activity className="w-6 h-6" />,
      color: "from-green-600 to-lime-500",
      products: [
        {
          name: "Lucern Bales",
          sizes: ["Standard Bales", "16KG - 18KG"],
          description: "High-quality alfalfa hay rich in protein and minerals",
          features: ["High Protein", "Excellent Palatability", "Rich in Calcium", "Premium Quality"]
        },
        {
          name: "Hay Bales",
          sizes: ["Standard Bales", "12KG - 14KG"],
          description: "Quality grass hay for ruminant roughage needs",
          features: ["Good Fiber", "Natural Nutrition", "Cost Effective", "Year-Round Supply"]
        },
        {
          name: "Wheat Straw Bales",
          sizes: ["Standard Bales"],
          description: "Wheat straw for bedding and low-quality roughage",
          features: ["Bedding Material", "Roughage Source", "Absorbent", "Economic Choice"]
        },
        {
          name: "Silage Hay",
          sizes: ["30KG"],
          description: "Fermented hay for preserved nutrition",
          features: ["Preserved Nutrition", "High Palatability", "Digestible", "Long Storage"]
        },
        {
          name: "Maize Silage",
          sizes: ["60KG"],
          description: "Fermented maize for high-energy roughage",
          features: ["High Energy", "Excellent Preservation", "Palatable", "Nutritious"]
        },
        {
          name: "Machicha",
          sizes: ["Variable"],
          description: "Traditional Kenyan roughage from local sources",
          features: ["Local Adaptation", "Natural Source", "Traditional Use", "Affordable"]
        }
      ]
    },
    {
      id: "molasses",
      title: "Molasses Products",
      description: "Energy-rich molasses for livestock palatability and energy",
      image: "https://images.unsplash.com/photo-1618513965492-badaf6cbdfed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2xhc3NlcyUyMHN1Z2FyJTIwY3JvcHxlbnwxfHx8fDE3NTYyMDI4OTB8MA&ixlib=rb-4.1.0&q=30&w=200",
      icon: <Truck className="w-6 h-6" />,
      color: "from-amber-600 to-yellow-500",
      products: [
        {
          name: "Plain Molasses",
          sizes: ["20L"],
          description: "Pure sugarcane molasses for energy and palatability",
          features: ["High Energy", "Palatability Enhancer", "Feed Binder", "Natural Sweetener"]
        },
        {
          name: "Feed Grade Molasses",
          sizes: ["20L"],
          description: "Specially processed molasses optimized for animal feed",
          features: ["Feed Optimized", "Enhanced Quality", "Consistent Properties", "Professional Grade"]
        }
      ]
    },
    {
      id: "camel",
      title: "Camel Feeds",
      description: "Specialized nutrition for camel farming",
      image: "https://images.unsplash.com/photo-1566163945938-7acaa6681057?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lbCUyMGZhcm1pbmclMjBsaXZlc3RvY2t8ZW58MXx8fHwxNTYyMDI4ODl8MA&ixlib=rb-4.1.0&q=30&w=200",
      icon: <Award className="w-6 h-6" />,
      color: "from-yellow-500 to-amber-600",
      products: []
    }
  ];

  // Get image URL based on size
  const getSizeImage = (size: string) => {
    if (size.includes("50KG") || size === "50KG") {
      return "https://images.unsplash.com/photo-1675735989549-917643fa6b2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltYWwlMjBmZWVkJTIwYmFnJTIwNTBrZ3xlbnwxfHx8fDE3NjQxODcyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("20KG") || size === "20KG" || size === "40KG") {
      return "https://images.unsplash.com/photo-1738104646339-a1f14405775b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZWVkJTIwc2FjayUyMHBhY2thZ2V8ZW5wxfHx8fDE3NjQxODcyA0fDA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("10KG") || size === "10KG") {
      return "https://images.unsplash.com/photo-1690983326555-8b8e27843a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFpbiUyMGJhZyUyMGJ1cmxhcHxlbnwxfHx8fDE3NjQxODcyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("Bale") || size.includes("bale")) {
      return "https://images.unsplash.com/photo-1647470234219-d5dfe144e29a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXklMjBiYWxlJTIwZmFybXxlbnwxfHx8fDE3NjQxODcyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (size.includes("L") || size.includes("60KG") || size.includes("30KG")) {
      return "https://images.unsplash.com/photo-1534604249772-be041aca80c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWNrZXQlMjBjb250YWluZXIlMjBmZWVkfGVufDF8fHx8MTc2NDE4NzIwNXww&ixlib=rb-4.1.0&q=80&w=1080";
    }
    return "https://images.unsplash.com/photo-1675735989549-917643fa6b2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltYWwlMjBmZWVkJTIwYmFnJTIwNTBrZ3xlbnwxfHx8fDE3NjQxODcyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080";
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length === 0) {
      setSearchResults([]);
      return;
    }

    const results: Array<Product & { categoryTitle: string; categoryColor: string; categoryId: string }> = [];
    
    productCategories.forEach(category => {
      category.products.forEach(product => {
        if (product.name.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            ...product,
            categoryTitle: category.title,
            categoryColor: category.color,
            categoryId: category.id
          });
        }
      });
    });

    setSearchResults(results);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  return (
    <div className="min-h-screen bg-field-gradient py-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient-farm mb-4">
            Our Complete Product Range
          </h1>
          <p className="text-lg text-[var(--farm-earth)] max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive selection of high-quality animal feeds, raw materials, 
            minerals, and supplements, designed to meet all your livestock nutrition needs across Kenya.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Badge className="bg-[var(--farm-green)] text-white px-4 py-2">
              <Package className="w-4 h-4 mr-2" />
              80+ Products
            </Badge>
            <Badge className="bg-[var(--farm-brown)] text-white px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Premium Quality
            </Badge>
            <Badge className="bg-[var(--farm-sage)] text-white px-4 py-2">
              <Award className="w-4 h-4 mr-2" />
              Since 2017
            </Badge>
          </div>
        </div>

        {/* Search Bar */}
        <Card className="card-farm mb-8 overflow-hidden shadow-xl">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-[var(--farm-green)]" />
              <Input
                type="text"
                placeholder="Search for products... (e.g., 'Dairy', 'Chick', 'Molasses')"
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-14 pr-12 py-6 text-lg border-2 border-[var(--farm-green)]/30 focus:border-[var(--farm-green)] rounded-xl"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 hover:bg-[var(--farm-cream)] rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-[var(--farm-earth)]" />
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="mt-3 text-sm text-[var(--farm-earth)]">
                {searchResults.length > 0 ? (
                  <>Found <span className="font-bold text-[var(--farm-green)]">{searchResults.length}</span> products matching "{searchQuery}"</>
                ) : (
                  <>No products found matching "{searchQuery}". Try a different search term.</>
                )}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchResults.length > 0 ? (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--farm-green-dark)]">
                Search Results
              </h2>
              <Button 
                onClick={handleClearSearch}
                className="btn-farm-secondary hover-farm-lift"
              >
                Browse All Categories
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card 
                    className="card-farm cursor-pointer overflow-hidden h-full border-2 border-transparent hover:border-[var(--farm-green)] transition-all duration-300 hover-farm-lift"
                    onClick={() => setSelectedProduct({
                      name: product.name,
                      description: product.description,
                      sizes: product.sizes,
                      features: product.features,
                      categoryColor: product.categoryColor,
                      categoryTitle: product.categoryTitle
                    })}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden group/card">
                      <ImageWithFallback
                        src={getSizeImage(product.sizes[0])}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                      
                      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <Badge className={`bg-gradient-to-r ${product.categoryColor} text-white border-white/40 mb-2`}>
                          {product.categoryTitle}
                        </Badge>
                        
                        <h3 className="text-lg font-bold mb-2">
                          {product.name}
                        </h3>
                        
                        <p className="text-sm text-white/90 mb-3 line-clamp-2">
                          {product.description}
                        </p>
                        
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

                        <div className="flex items-center gap-2 text-sm font-bold">
                          <span>Click for Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        ) : searchQuery.length > 0 ? null : (
          /* Product Categories - Only show when not searching */
          <div className="space-y-8">
            {productCategories.map((category) => (
              <Card key={category.id} className="card-farm overflow-hidden">
                <CardHeader className="p-0">
                  <div className="relative h-80 md:h-96 group cursor-pointer">
                    {/* Full Cover Image */}
                    <ImageWithFallback
                      src={category.image}    
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform duration-700"
                      loading="lazy"
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent`}></div>
                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`p-3 bg-gradient-to-r ${category.color} rounded-full shadow-lg`}>
                          {category.icon}
                        </div>
                        <Badge className="bg-white/25 text-white border-white/40 px-3 py-1">
                          {category.products.length} Products
                        </Badge>
                      </div>
                      <CardTitle className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                        {category.title}
                      </CardTitle>
                      <CardDescription className="text-white/95 text-lg drop-shadow-md mb-4">
                        {category.description}
                      </CardDescription>

                      {/* View All Products Button - Now inside the image */}
                      {category.products.length > 0 ? (
                        <Button 
                          onClick={() => onSelectCategory(category.id)}
                          className="w-full bg-white/95 hover:bg-white text-[var(--farm-green-dark)] border-2 border-white/50 hover:border-white shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-between text-lg py-6 font-bold"
                        >
                          <span className="flex items-center space-x-2">
                            <Package className="w-5 h-5" />
                            <span>View All Products</span>
                          </span>
                          <ArrowRight className="w-5 h-5" />
                        </Button>
                      ) : (
                        <div className="text-center py-6 px-6 bg-white/95 rounded-xl">
                          <div className="flex items-center justify-center gap-2 mb-3">
                            <Clock className="w-6 h-6 text-[var(--farm-brown)]" />
                            <h3 className="text-xl font-bold text-[var(--farm-earth)]">
                              Coming Soon
                            </h3>
                          </div>
                          <p className="text-[var(--farm-earth)] mb-4 leading-relaxed text-sm">
                            We're developing specialized products for this category.
                          </p>
                          <Button className="btn-farm-primary hover-farm-lift">
                            <Phone className="w-4 h-4 mr-2" />
                            Contact for Availability
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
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
                <ArrowRight className="w-5 h-5 ml-2" />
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
                <div className="flex items-center gap-3 mb-2">
                  <Badge className={`bg-gradient-to-r ${selectedProduct.categoryColor} text-white px-3 py-1.5`}>
                    {selectedProduct.categoryTitle}
                  </Badge>
                </div>
                <DialogTitle className="text-2xl md:text-3xl text-[var(--farm-green-dark)] flex items-center gap-3">
                  <Package className="w-8 h-8" />
                  {selectedProduct.name}
                </DialogTitle>
                <DialogDescription className="text-base mt-2">
                  {selectedProduct.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* All Available Sizes with Animation */}
                <div>
                  <h3 className="text-lg font-semibold text-[var(--farm-earth)] mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[var(--farm-green)]" />
                    Available Package Sizes
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {selectedProduct.sizes.map((size, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Card className="card-farm border-2 border-transparent hover:border-[var(--farm-green)] transition-all">
                          <CardContent className="p-4">
                            <div className="aspect-square mb-3 rounded-lg overflow-hidden">
                              <ImageWithFallback
                                src={getSizeImage(size)}
                                alt={`${selectedProduct.name} - ${size}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <Badge className="w-full justify-center bg-[var(--farm-green)] text-white py-2">
                              {size}
                            </Badge>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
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
                <div className="pt-6 border-t flex gap-3">
                  <Button 
                    className="flex-1 btn-farm-primary hover-farm-lift text-lg py-6"
                    onClick={() => {
                      setSelectedProduct(null);
                      onNavigate('outlets');
                    }}
                  >
                    <Truck className="w-5 h-5 mr-2" />
                    Visit Our Outlets
                  </Button>
                  <Button 
                    className="btn-farm-secondary hover-farm-lift py-6"
                    onClick={() => setSelectedProduct(null)}
                  >
                    <X className="w-5 h-5" />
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

// Export product categories for use in CategoryProductsPage
export const productCategories = [
  {
    id: "cattle",
    title: "Cattle Feeds",
    description: "Premium nutrition for dairy and beef cattle",
    image: "https://images.unsplash.com/photo-1706383832009-2608356db39d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGNhdHRsZSUyMGdyYXppbmd8ZW58MXx8fHwxNzYzNzI3NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: <Activity className="w-6 h-6" />,
    color: "from-green-500 to-emerald-600",
    products: [
      {
        name: "Cattle Fattener",
        sizes: ["50KG", "20KG", "10KG"],
        description: "High-energy feed for beef cattle weight gain and finishing",
        features: ["Fast Weight Gain", "High Energy Density", "Improved Marbling"]
      },
      {
        name: "Dairy Meal",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Complete nutrition for lactating dairy cows",
        features: ["Increased Milk Production", "Better Milk Quality", "Enhanced Palatability"]
      },
      {
        name: "Bull Meal",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Specialized nutrition for breeding bulls and beef cattle",
        features: ["Muscle Development", "Breeding Performance", "Optimal Body Condition"]
      },
      {
        name: "Calf Meal",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Nutritious feed for growing calves",
        features: ["Growth Support", "Easy Digestion", "Strong Development"]
      },
      {
        name: "Calf Starter",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Early nutrition for young calves transitioning from milk",
        features: ["Smooth Transition", "Digestive Health", "Immune Support"]
      }
    ]
  },
  {
    id: "sheep-goat",
    title: "Sheep & Goat Feeds",
    description: "Specialized nutrition for small ruminants",
    image: "https://images.unsplash.com/photo-1650563123832-0f74ee223d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGVlcCUyMGdvYXRzJTIwZmxvY2t8ZW58MXx8fHwxNzYzNzI3NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: <Heart className="w-6 h-6" />,
    color: "from-amber-500 to-orange-600",
    products: [
      {
        name: "Sheep & Goat Feed",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Complete balanced nutrition for sheep and goats of all ages",
        features: ["Balanced Minerals", "High Palatability", "Improved Reproduction", "Enhanced Growth"]
      }
    ]
  },
  {
    id: "poultry",
    title: "Poultry Feeds",
    description: "Complete nutrition for all poultry types",
    image: "https://images.unsplash.com/photo-1723625449724-b756a2bac3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VucyUyMHBvdWx0cnklMjBmYXJtfGVufDF8fHx8MTc2MzcyNzY1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: <Package className="w-6 h-6" />,
    color: "from-red-500 to-pink-600",
    products: [
      {
        name: "Chick Mash",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Starter feed for day-old chicks up to 8 weeks",
        features: ["High Protein", "Easy Digestion", "Fast Growth", "Disease Resistance"]
      },
      {
        name: "Growers Mash",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Growth feed for pullets from 8-18 weeks",
        features: ["Balanced Growth", "Bone Development", "Feather Formation", "Preparation for Laying"]
      },
      {
        name: "Layers Mash",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Complete feed for laying hens producing eggs",
        features: ["High Calcium", "Consistent Laying", "Strong Egg Shells", "Quality Eggs"]
      },
      {
        name: "Kienyeji Mash",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Natural feed for indigenous free-range chickens",
        features: ["Local Adaptation", "Natural Ingredients", "Improved Hardiness", "Enhanced Flavor"]
      },
      {
        name: "Kienyeji Finisher",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Finishing feed for indigenous chickens ready for market",
        features: ["Weight Optimization", "Meat Quality", "Natural Growth", "Market Ready"]
      },
      {
        name: "Broiler Starter",
        sizes: ["50KG", "20KG", "10KG"],
        description: "High-protein starter feed for broiler chickens",
        features: ["22% Protein", "Rapid Growth", "Strong Development", "Feed Efficiency"]
      },
      {
        name: "Broiler Finisher",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Finishing feed for market-ready broiler chickens",
        features: ["High Energy", "Weight Gain", "Meat Quality", "Cost Effective"]
      }
    ]
  },
  {
    id: "pig",
    title: "Pig Feeds",
    description: "Specialized nutrition for swine production",
    image: "https://images.unsplash.com/photo-1712732249476-83f7568a0b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWdzJTIwZmFybSUyMGxpdmVzdG9ja3xlbnwxfHx8fDE3NTYyMDI4OTB8MA&ixlib=rb-4.1.0&q=30&w=200",
    icon: <Shield className="w-6 h-6" />,
    color: "from-pink-500 to-rose-600",
    products: [
      {
        name: "Pig Finisher",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Final stage feed for market-ready pigs",
        features: ["Lean Meat Production", "Optimal Weight Gain", "Feed Efficiency", "Market Weight"]
      },
      {
        name: "Sow and Weaner",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Specialized feed for breeding sows and weaned piglets",
        features: ["Reproductive Health", "Milk Production", "Piglet Survival", "Healthy Weaning"]
      }
    ]
  },
  {
    id: "raw-materials",
    title: "Raw Materials & Ingredients",
    description: "Quality ingredients for feed mixing and supplementation",
    image: "https://images.unsplash.com/photo-1731361151020-43043b939fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JuJTIwZ3JhaW4lMjBoYXJ2ZXN0fGVufDF8fHx8MTc1NjIwMjg5MHww&ixlib=rb-4.1.0&q=30&w=200",
    icon: <Package className="w-6 h-6" />,
    color: "from-yellow-600 to-orange-500",
    products: [
      {
        name: "Maize Germ",
        sizes: ["50KG", "40KG"],
        description: "High-energy maize by-product rich in oil and protein",
        features: ["High Fat Content", "Energy Dense", "Palatability", "Natural Source"]
      },
      {
        name: "Wheat Bran",
        sizes: ["50KG", "40KG"],
        description: "Fiber-rich wheat by-product for ruminant nutrition",
        features: ["High Fiber", "Bulk Provider", "Digestive Health", "Cost Effective"]
      },
      {
        name: "Pollard",
        sizes: ["50KG", "40KG"],
        description: "Fine wheat milling by-product with moderate protein",
        features: ["Moderate Protein", "Good Palatability", "Energy Source", "Bulk Feed"]
      },
      {
        name: "Njenga",
        sizes: ["50KG"],
        description: "Local feed ingredient popular in Kenyan livestock nutrition",
        features: ["Local Adaptation", "Cost Effective", "Good Palatability", "Traditional Use"]
      },
      {
        name: "Soya Meal",
        sizes: ["50KG"],
        description: "High-quality protein source from soybean processing",
        features: ["High Protein", "Complete Amino Acids", "Excellent Digestibility", "Growth Promoter"]
      },
      {
        name: "Sunflower Cake",
        sizes: ["50KG"],
        description: "Protein-rich sunflower seed by-product",
        features: ["Quality Protein", "Good Palatability", "Lysine Rich", "Natural Source"]
      },
      {
        name: "Soya MDOC Meal",
        sizes: ["50KG"],
        description: "Modified soya meal with enhanced nutritional profile",
        features: ["Enhanced Nutrition", "Improved Digestibility", "Balanced Amino Acids", "Premium Quality"]
      },
      {
        name: "Cotton Cake",
        sizes: ["50KG"],
        description: "Protein supplement from cotton seed processing",
        features: ["High Protein", "Cost Effective", "Good Amino Acids", "Energy Source"]
      },
      {
        name: "Canola",
        sizes: ["50KG"],
        description: "High-quality canola seed meal with excellent protein",
        features: ["Premium Protein", "Low Fiber", "Good Palatability", "Balanced Nutrition"]
      },
      {
        name: "Groundnut Meal",
        sizes: ["50KG"],
        description: "Protein-rich groundnut processing by-product",
        features: ["High Protein", "Good Taste", "Natural Source", "Energy Rich"]
      },
      {
        name: "Fish Meal",
        sizes: ["50KG"],
        description: "Premium protein source from fish processing",
        features: ["Complete Amino Acids", "High Digestibility", "Growth Promoter", "Premium Quality"]
      },
      {
        name: "Ochong'a",
        sizes: ["50KG"],
        description: "Traditional Kenyan feed ingredient for livestock",
        features: ["Local Favorite", "Natural Source", "Good Palatability", "Traditional Use"]
      }
    ]
  },
  {
    id: "mineral-supplements",
    title: "Mineral Supplements & Additives",
    description: "Essential minerals and supplements for livestock health",
    image: "https://images.unsplash.com/photo-1699027833343-668341021344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lcmFsJTIwc3VwcGxlbWVudHMlMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NTYyMDI4OTB8MA&ixlib=rb-4.1.0&q=30&w=200",
    icon: <Star className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-600",
    products: [
      {
        name: "High Phosphorus",
        sizes: ["50KG"],
        description: "High phosphorus mineral supplement for bone development",
        features: ["Bone Strength", "Mineral Balance", "Growth Support", "Reproductive Health"]
      },
      {
        name: "Beef Mineral Lick",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Complete mineral supplement specifically for beef cattle",
        features: ["Trace Elements", "Appetite Stimulant", "Health Maintenance", "Growth Support"]
        },
      {
        name: "Sheep & Goat Lick",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Specialized mineral lick for small ruminants",
        features: ["Small Ruminant Specific", "Reproductive Health", "Wool/Hair Quality", "Disease Prevention"]
      },
      {
        name: "Feed Lime",
        sizes: ["50KG"],
        description: "Calcium supplement to improve feed quality and pH",
        features: ["pH Balance", "Calcium Source", "Feed Quality", "Digestive Health"]
      },
      {
        name: "Mineral Protein Drought Lick",
        sizes: ["50KG", "20KG", "10KG"],
        description: "Specialized supplement for drought conditions",
        features: ["Drought Survival", "Protein Supplement", "Stress Relief", "Emergency Nutrition"]
      },
      {
        name: "High Phosphorus P12 Concentrate",
        sizes: ["50KG"],
        description: "Concentrated phosphorus supplement for enhanced bone development",
        features: ["12% Phosphorus", "Concentrated Formula", "Bone Development", "Reproductive Health"]
      },
      {
        name: "Coarse Salt",
        sizes: ["50KG"],
        description: "Essential sodium chloride for livestock hydration and health",
        features: ["Hydration Balance", "Appetite Stimulant", "Essential Minerals", "Daily Requirement"]
      },
      {
        name: "Magadi Coarse Salt",
        sizes: ["50KG"],
        description: "Premium quality salt from Lake Magadi for livestock",
        features: ["Natural Source", "High Purity", "Trace Minerals", "Premium Quality"]
      }
    ]
  },
  {
    id: "forage",
    title: "Forage & Roughages",
    description: "Quality roughage for ruminant nutrition and bedding",
    image: "https://images.unsplash.com/photo-1695862984074-46ef1a4c32e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXklMjBmb3JhZ2UlMjBmYXJtaW5nfGVufDF8fHx8MTc1NjIwMjg5MHww&ixlib=rb-4.1.0&q=30&w=200",
    icon: <Activity className="w-6 h-6" />,
    color: "from-green-600 to-lime-500",
    products: [
      {
        name: "Lucern Bales",
        sizes: ["Standard Bales", "16KG - 18KG"],
        description: "High-quality alfalfa hay rich in protein and minerals",
        features: ["High Protein", "Excellent Palatability", "Rich in Calcium", "Premium Quality"]
      },
      {
        name: "Hay Bales",
        sizes: ["Standard Bales", "12KG - 14KG"],
        description: "Quality grass hay for ruminant roughage needs",
        features: ["Good Fiber", "Natural Nutrition", "Cost Effective", "Year-Round Supply"]
      },
      {
        name: "Wheat Straw Bales",
        sizes: ["Standard Bales"],
        description: "Wheat straw for bedding and low-quality roughage",
        features: ["Bedding Material", "Roughage Source", "Absorbent", "Economic Choice"]
      },
      {
        name: "Silage Hay",
        sizes: ["30KG"],
        description: "Fermented hay for preserved nutrition",
        features: ["Preserved Nutrition", "High Palatability", "Digestible", "Long Storage"]
      },
      {
        name: "Maize Silage",
        sizes: ["60KG"],
        description: "Fermented maize for high-energy roughage",
        features: ["High Energy", "Excellent Preservation", "Palatable", "Nutritious"]
      },
      {
        name: "Machicha",
        sizes: ["Variable"],
        description: "Traditional Kenyan roughage from local sources",
        features: ["Local Adaptation", "Natural Source", "Traditional Use", "Affordable"]
      }
    ]
  },
  {
    id: "molasses",
    title: "Molasses Products",
    description: "Energy-rich molasses for livestock palatability and energy",
    image: "https://images.unsplash.com/photo-1618513965492-badaf6cbdfed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2xhc3NlcyUyMHN1Z2FyJTIwY3JvcHxlbnwxfHx8fDE3NTYyMDI4OTB8MA&ixlib=rb-4.1.0&q=30&w=200",
    icon: <Truck className="w-6 h-6" />,
    color: "from-amber-600 to-yellow-500",
    products: [
      {
        name: "Plain Molasses",
        sizes: ["20L"],
        description: "Pure sugarcane molasses for energy and palatability",
        features: ["High Energy", "Palatability Enhancer", "Feed Binder", "Natural Sweetener"]
      },
      {
        name: "Feed Grade Molasses",
        sizes: ["20L"],
        description: "Specially processed molasses optimized for animal feed",
        features: ["Feed Optimized", "Enhanced Quality", "Consistent Properties", "Professional Grade"]
      }
    ]
  },
  {
    id: "camel",
    title: "Camel Feeds",
    description: "Specialized nutrition for camel farming",
    image: "https://images.unsplash.com/photo-1566163945938-7acaa6681057?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lbCUyMGZhcm1pbmclMjBsaXZlc3RvY2t8ZW58MXx8fHwxNTYyMDI4ODl8MA&ixlib=rb-4.1.0&q=30&w=200",
    icon: <Award className="w-6 h-6" />,
    color: "from-yellow-500 to-amber-600",
    products: []
  }
];