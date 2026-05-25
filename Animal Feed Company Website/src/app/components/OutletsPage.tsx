import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { 
  MapPin, 
  Phone, 
  Clock, 
  Navigation, 
  Factory,
  Store,
  Car,
  Bus,
  Users,
  Award,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Globe,
  Mail,
  Calendar,
  Truck,
  Heart,
  Star,
  Target,
  X,
  MessageCircle
} from "lucide-react";

export function OutletsPage() {
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [hoveredOutlet, setHoveredOutlet] = useState<string | null>(null);
  const [selectedOutletForModal, setSelectedOutletForModal] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Helper function to create WhatsApp link
  const getWhatsAppLink = (phone: string, outletName: string) => {
    const message = `Hello, I'm interested in First Choice Mineral Feeds products at ${outletName}`;
    const phoneNumber = phone.replace(/\+/g, '').replace(/\s/g, '');
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  // Helper function to open Google Maps with all outlets
  const openGoogleMaps = () => {
    // Create a Google Maps search URL for First Choice Mineral Feeds in Central Kenya
    // This will show all outlets if they're registered on Google Maps
    const searchQuery = 'First Choice Mineral Feeds Central Kenya';
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}/@-0.4,36.95,11z`;
    window.open(mapsUrl, '_blank');
  };

  const outlets = [
    {
      id: 'factory',
      name: 'Kiganjo Factory & Head Office',
      type: 'Factory',
      town: 'Kiganjo',
      address: 'Kiganjo Town, Central Kenya',
      phone: '+254738464941',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Manufacturing', 'Bulk Orders', 'Quality Control', 'Research & Development', 'Administrative'],
      specialties: ['Custom Feed Formulation', 'Bulk Distribution', 'Technical Support'],
      description: 'Our state-of-the-art manufacturing facility and head office, where all First Choice feeds are produced with the highest quality standards.',
      image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.3667, lng: 36.9667 },
      featured: true,
      color: 'from-[var(--farm-brown)] to-[var(--farm-brown-dark)]',
      icon: <Factory className="w-6 h-6" />
    },
    {
      id: 'nyeri',
      name: 'Nyeri Outlet',
      type: 'Retail Outlet',
      town: 'Nyeri',
      address: 'Nyeri Town, Central Kenya',
      phone: '+254728999703',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Nutrition Advice', 'Delivery Service', 'Product Support'],
      specialties: ['Dairy Feeds', 'Poultry Nutrition', 'Mineral Supplements'],
      description: 'Our flagship retail outlet serving Nyeri town and surrounding areas with comprehensive animal nutrition solutions.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.4167, lng: 36.9500 },
      featured: true,
      color: 'from-[var(--farm-green)] to-[var(--farm-green-dark)]',
      icon: <Store className="w-6 h-6" />
    },
    {
      id: 'narumoru',
      name: 'Narumoru Outlet',
      type: 'Retail Outlet',
      town: 'Narumoru',
      address: 'Narumoru Town, Central Kenya',
      phone: '+254757067922',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Nutrition Consultation', 'Home Delivery', 'Bulk Orders'],
      specialties: ['Cattle Feeds', 'Sheep & Goat Nutrition', 'Raw Materials'],
      description: 'Serving the Narumoru community with quality feeds and expert nutrition advice for all livestock.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.1667, lng: 37.0000 },
      color: 'from-[var(--farm-red)] to-red-700',
      icon: <Store className="w-6 h-6" />
    },
    {
      id: 'chaka-safari',
      name: 'Chaka Safari Place Outlet',
      type: 'Retail Outlet',
      town: 'Chaka',
      address: 'Chaka Safari Place, Central Kenya',
      phone: '+254711569175',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Technical Support', 'Delivery Service', 'Training Programs'],
      specialties: ['Poultry Feeds', 'Mineral Supplements', 'Forage Solutions'],
      description: 'Dedicated to serving Chaka Safari Place area farmers with specialized feeds and comprehensive animal nutrition support.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.5000, lng: 36.8500 },
      color: 'from-purple-600 to-purple-800',
      icon: <Store className="w-6 h-6" />
    },
    {
      id: 'chaka',
      name: 'Chaka Outlet',
      type: 'Retail Outlet',
      town: 'Chaka',
      address: 'Chaka Town, Central Kenya',
      phone: '+254759721324',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Technical Support', 'Delivery Service', 'Training Programs'],
      specialties: ['Poultry Feeds', 'Mineral Supplements', 'Forage Solutions'],
      description: 'Dedicated to serving Chaka farmers with specialized feeds and comprehensive animal nutrition support.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.5100, lng: 36.8600 },
      color: 'from-indigo-600 to-indigo-800',
      icon: <Store className="w-6 h-6" />
    },
    {
      id: 'kiawara',
      name: 'Kiawara Outlet',
      type: 'Retail Outlet',
      town: 'Kiawara',
      address: 'Kiawara Town, Central Kenya',
      phone: '+254724963953',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sun: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Farm Visits', 'Nutrition Planning', 'Emergency Supply'],
      specialties: ['Dairy Nutrition', 'Calf Feeds', 'Mineral Licks'],
      description: 'Supporting Kiawara area farmers with quality feeds and personalized nutrition solutions. Open 7 days a week for your convenience.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.3000, lng: 37.1000 },
      color: 'from-emerald-600 to-emerald-800',
      icon: <Store className="w-6 h-6" />
    },
    {
      id: 'othaya',
      name: 'Othaya Outlet',
      type: 'Retail Outlet',
      town: 'Othaya',
      address: 'Othaya Town, Central Kenya',
      phone: '+254711137517',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Nutrition Advice', 'Bulk Orders', 'Quality Assurance'],
      specialties: ['Mixed Farming Solutions', 'Small Ruminant Feeds', 'Organic Options'],
      description: 'Providing Othaya farmers with comprehensive feed solutions and expert agricultural guidance.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.5500, lng: 36.9000 },
      color: 'from-orange-600 to-orange-800',
      icon: <Store className="w-6 h-6" />
    },
    {
      id: 'gatitu',
      name: 'Gatitu Outlet',
      type: 'Retail Outlet',
      town: 'Gatitu',
      address: 'Gatitu Town, Central Kenya',
      phone: '+254757901806',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Nutrition Consultation', 'Delivery Service', 'Product Support'],
      specialties: ['Cattle Feeds', 'Dairy Nutrition', 'Feed Supplements'],
      description: 'Serving Gatitu community with quality feeds and expert nutrition advice for all livestock needs.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.4800, lng: 36.9800 },
      color: 'from-cyan-600 to-cyan-800',
      icon: <Store className="w-6 h-6" />
    },
    {
      id: 'kagumo',
      name: 'Kagumo Outlet',
      type: 'Retail Outlet',
      town: 'Kagumo',
      address: 'Kagumo Town, Central Kenya',
      phone: '+254722334285',
      email: 'mineralfeeds@gmail.com',
      hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      services: ['Retail Sales', 'Educational Workshops', 'Delivery Service', 'After-sales Support'],
      specialties: ['Broiler Feeds', 'Layer Nutrition', 'Feed Supplements'],
      description: 'Serving Kagumo community with quality poultry and livestock feeds plus expert nutrition guidance.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop&q=40',
      coordinates: { lat: -0.4500, lng: 37.0500 },
      color: 'from-teal-600 to-teal-800',
      icon: <Store className="w-6 h-6" />
    }
  ];

  const filteredOutlets = selectedOutlet === 'all' 
    ? outlets 
    : outlets.filter(outlet => outlet.type.toLowerCase().includes(selectedOutlet.toLowerCase()));

  const stats = [
    { label: 'Total Locations', value: '9', icon: <MapPin className="w-6 h-6" /> },
    { label: 'Retail Outlets', value: '8', icon: <Store className="w-6 h-6" /> },
    { label: 'Manufacturing Facility', value: '1', icon: <Factory className="w-6 h-6" /> },
    { label: 'Central Kenya Coverage', value: '100%', icon: <Target className="w-6 h-6" /> }
  ];

  const services = [
    {
      icon: <Users className="w-8 h-8 text-[var(--farm-green)]" />,
      title: 'Expert Consultation',
      description: 'Professional nutrition advice from our qualified animal nutritionists at every outlet.'
    },
    {
      icon: <Truck className="w-8 h-8 text-[var(--farm-brown)]" />,
      title: 'Delivery Service',
      description: 'Convenient delivery service available for bulk orders and regular customers.'
    },
    {
      icon: <CheckCircle2 className="w-8 h-8 text-[var(--farm-red)]" />,
      title: 'Quality Guarantee',
      description: 'All products come with our quality guarantee and full technical support.'
    },
    {
      icon: <Calendar className="w-8 h-8 text-purple-600" />,
      title: 'Training Programs',
      description: 'Regular farmer training sessions on nutrition, feeding practices, and animal health.'
    }
  ];

  return (
    <div className="bg-gradient-to-b from-[var(--farm-warm-white)] via-[var(--farm-cream)] to-[var(--farm-green-light)] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-8 lg:py-10 bg-field-gradient overflow-hidden">
        <div className="absolute inset-0 bg-farm-pattern opacity-30"></div>
        <div className="absolute inset-0 bg-grain-texture"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-3 bg-[var(--farm-green)] text-white hover:bg-[var(--farm-green-dark)] px-5 py-2 animate-gentle-float">
              <MapPin className="w-4 h-4 mr-2" />
              9 Locations Across Central Kenya
            </Badge>
            <h1 className="text-3xl lg:text-4xl mb-3 text-gradient-farm animate-fade-in-up">
              Our Outlets & Factory
            </h1>
            <p className="text-base lg:text-lg text-[var(--farm-earth)] mb-5 max-w-3xl mx-auto leading-relaxed">
              Visit any of our 8 strategically located outlets or our state-of-the-art factory in Kiganjo. 
              Experience personalized service and expert nutrition advice wherever you are in Central Kenya.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} 
                     className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-farm-soft hover-farm-lift animate-fade-in-up"
                     style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex flex-col items-center">
                    <div className="text-[var(--farm-green)] mb-1.5 animate-gentle-float">
                      {stat.icon}
                    </div>
                    <div className="text-xl font-bold text-[var(--farm-earth)] mb-0.5">{stat.value}</div>
                    <div className="text-xs text-[var(--farm-earth)] text-center">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Tabs value={selectedOutlet} onValueChange={setSelectedOutlet} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-[var(--farm-cream)] p-2 rounded-full">
                <TabsTrigger 
                  value="all" 
                  className="rounded-full data-[state=active]:bg-[var(--farm-green)] data-[state=active]:text-white transition-all duration-300"
                >
                  All Locations ({outlets.length})
                </TabsTrigger>
                <TabsTrigger 
                  value="retail" 
                  className="rounded-full data-[state=active]:bg-[var(--farm-green)] data-[state=active]:text-white transition-all duration-300"
                >
                  Retail Outlets (8)
                </TabsTrigger>
                <TabsTrigger 
                  value="factory" 
                  className="rounded-full data-[state=active]:bg-[var(--farm-green)] data-[state=active]:text-white transition-all duration-300"
                >
                  Factory (1)
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Outlets Grid */}
      <section className="py-16 bg-pasture">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-[var(--farm-brown)] text-white hover:bg-[var(--farm-brown-dark)]">
                Our Locations
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-earth">
                Find Your Nearest First Choice Outlet
              </h2>
              <p className="text-xl text-[var(--farm-earth)] max-w-2xl mx-auto">
                Each location is staffed with knowledgeable professionals ready to provide personalized 
                nutrition advice and high-quality feeds for your livestock.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredOutlets.map((outlet, index) => (
                <Card 
                  key={outlet.id}
                  className="card-farm card-farm-featured overflow-hidden group transition-all duration-500 cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onMouseEnter={() => setHoveredOutlet(outlet.id)}
                  onMouseLeave={() => setHoveredOutlet(null)}
                  onClick={() => {
                    setSelectedOutletForModal(outlet);
                    setIsModalOpen(true);
                  }}
                >
                  <div className="relative overflow-hidden">
                    <ImageWithFallback 
                      src={outlet.image}
                      alt={`${outlet.name} - First Choice Mineral Feeds`}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Outlet Type Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className={`bg-gradient-to-r ${outlet.color} text-white animate-gentle-float`}>
                        <div className="mr-2">{outlet.icon}</div>
                        {outlet.type}
                      </Badge>
                    </div>
                    
                    {/* Featured Badge */}
                    {outlet.featured && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-[var(--farm-red)] text-white animate-gentle-float">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}

                    {/* Quick Info Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-xl mb-1">{outlet.name}</h3>
                      <p className="text-white/90 text-sm flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {outlet.town}
                      </p>
                    </div>
                  </div>
                  
                  <CardContent className="p-5">
                    <div className="space-y-3">
                      {/* Quick Contact */}
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-[var(--farm-earth)]">
                          <Phone className="w-4 h-4 mr-2 text-[var(--farm-brown)]" />
                          <span>{outlet.phone}</span>
                        </div>
                      </div>
                      
                      {/* Top Services Preview */}
                      <div className="flex flex-wrap gap-1">
                        {outlet.services.slice(0, 2).map((service, idx) => (
                          <Badge key={idx} className="bg-[var(--farm-green-light)] text-[var(--farm-green-dark)] text-xs">
                            {service}
                          </Badge>
                        ))}
                        {outlet.services.length > 2 && (
                          <Badge className="bg-[var(--farm-cream)] text-[var(--farm-earth)] text-xs">
                            +{outlet.services.length - 2} more
                          </Badge>
                        )}
                      </div>
                      
                      {/* Quick Contact Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          asChild
                          variant="outline"
                          size="sm"
                          className="border-[var(--farm-green)] text-[var(--farm-green)] hover:bg-[var(--farm-green)] hover:text-white"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a href={`tel:${outlet.phone}`}>
                            <Phone className="w-3 h-3 mr-1" />
                            Call
                          </a>
                        </Button>
                        <Button 
                          asChild
                          variant="outline"
                          size="sm"
                          className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a 
                            href={getWhatsAppLink(outlet.phone, outlet.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="w-3 h-3 mr-1" />
                            WhatsApp
                          </a>
                        </Button>
                      </div>
                      
                      {/* View Details Button */}
                      <Button className="w-full btn-farm-primary hover-farm-lift text-sm">
                        <Store className="w-4 h-4 mr-2" />
                        View Outlet Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-harvest">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-[var(--farm-red)] text-white hover:bg-red-700">
                <Globe className="w-4 h-4 mr-2" />
                Coverage Map
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-earth">
                Comprehensive Central Kenya Coverage
              </h2>
              <p className="text-xl text-[var(--farm-earth)] max-w-3xl mx-auto">
                Our strategic network of outlets ensures that quality First Choice feeds 
                are always within reach, no matter where you farm in Central Kenya.
              </p>
            </div>
            
            <Card className="card-farm-featured overflow-hidden">
              <CardContent className="p-8">
                <div className="relative h-96 bg-gradient-to-br from-[var(--farm-green-light)] to-[var(--farm-cream)] rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-[var(--farm-green)] mx-auto mb-4 animate-gentle-float" />
                    <h3 className="text-2xl font-semibold mb-2 text-gradient-farm">Interactive Map</h3>
                    <p className="text-[var(--farm-earth)] mb-6 max-w-md">
                      Click on any location marker to view detailed information, 
                      contact details, and get directions to our outlets.
                    </p>
                    <Button className="btn-farm-primary hover-farm-lift" onClick={openGoogleMaps}>
                      View Interactive Map
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-[var(--farm-green)] text-white hover:bg-[var(--farm-green-dark)]">
                Our Services
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-farm">
                What You Can Expect at Every Outlet
              </h2>
              <p className="text-xl text-[var(--farm-earth)] max-w-3xl mx-auto">
                Consistent quality service and expert support across all our locations, 
                ensuring you get the best nutrition solutions for your livestock.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <Card key={index} 
                      className="card-farm hover-farm-lift animate-fade-in-up text-center" 
                      style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4 animate-gentle-float">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-[var(--farm-earth)] leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outlet Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[95vw] lg:max-w-[85vw] max-h-[90vh] overflow-y-auto">
          {selectedOutletForModal && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge className={`bg-gradient-to-r ${selectedOutletForModal.color} text-white`}>
                    <div className="mr-2">{selectedOutletForModal.icon}</div>
                    {selectedOutletForModal.type}
                  </Badge>
                  {selectedOutletForModal.featured && (
                    <Badge className="bg-[var(--farm-red)] text-white">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>
                <DialogTitle className="text-2xl lg:text-3xl font-bold text-gradient-farm mb-4">
                  {selectedOutletForModal.name}
                </DialogTitle>
                <DialogDescription className="text-[var(--farm-earth)] leading-relaxed">
                  {selectedOutletForModal.description}
                </DialogDescription>
              </DialogHeader>

              {/* Outlet Image */}
              <div className="relative rounded-xl overflow-hidden mb-6">
                <ImageWithFallback 
                  src={selectedOutletForModal.image}
                  alt={`${selectedOutletForModal.name} - First Choice Mineral Feeds`}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-lg flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    {selectedOutletForModal.address}
                  </p>
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <Card className="card-farm">
                  <CardContent className="p-4">
                    <p className="font-semibold text-[var(--farm-earth)] mb-3 flex items-center">
                      <Phone className="w-5 h-5 mr-2 text-[var(--farm-green)]" />
                      Contact Options
                    </p>
                    <div className="space-y-2">
                      <a 
                        href={`tel:${selectedOutletForModal.phone}`}
                        className="flex items-center justify-between p-2 rounded-lg bg-[var(--farm-cream)] hover:bg-[var(--farm-green-light)] transition-colors group"
                      >
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 text-[var(--farm-green)]" />
                          <span className="text-sm text-[var(--farm-earth)]">{selectedOutletForModal.phone}</span>
                        </div>
                        <span className="text-xs text-[var(--farm-green)] opacity-0 group-hover:opacity-100 transition-opacity">
                          Call
                        </span>
                      </a>
                      <a 
                        href={getWhatsAppLink(selectedOutletForModal.phone, selectedOutletForModal.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors group"
                      >
                        <div className="flex items-center">
                          <MessageCircle className="w-4 h-4 mr-2 text-green-600" />
                          <span className="text-sm text-[var(--farm-earth)]">WhatsApp</span>
                        </div>
                        <span className="text-xs text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          Chat
                        </span>
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-farm">
                  <CardContent className="p-4">
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 mr-3 text-[var(--farm-green)] mt-1 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[var(--farm-earth)] mb-1">Email</p>
                        <p className="text-[var(--farm-earth)] break-all">{selectedOutletForModal.email}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Operating Hours */}
              <Card className="card-farm mb-6">
                <CardContent className="p-4">
                  <div className="flex items-start">
                    <Clock className="w-5 h-5 mr-3 text-[var(--farm-brown)] mt-1" />
                    <div>
                      <p className="font-semibold text-[var(--farm-earth)] mb-1">Operating Hours</p>
                      <p className="text-[var(--farm-earth)]">{selectedOutletForModal.hours}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Services */}
              <div className="mb-6">
                <h3 className="font-semibold text-xl text-[var(--farm-earth)] mb-3 flex items-center">
                  <CheckCircle2 className="w-6 h-6 mr-2 text-[var(--farm-green)]" />
                  Services Available
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedOutletForModal.services.map((service, idx) => (
                    <Badge key={idx} className="bg-[var(--farm-green-light)] text-[var(--farm-green-dark)]">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-6">
                <h3 className="font-semibold text-xl text-[var(--farm-earth)] mb-3 flex items-center">
                  <Award className="w-6 h-6 mr-2 text-[var(--farm-brown)]" />
                  Our Specialties
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedOutletForModal.specialties.map((specialty, idx) => (
                    <Badge key={idx} className="bg-[var(--farm-brown)]/10 text-[var(--farm-brown)]">
                      <Sparkles className="w-3 h-3 mr-1" />
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[var(--farm-cream)]">
                <Button 
                  asChild
                  className="flex-1 btn-farm-primary hover-farm-lift"
                >
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedOutletForModal.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </a>
                </Button>
                <Button 
                  asChild
                  className="flex-1 btn-farm-secondary hover-farm-lift"
                >
                  <a href={`tel:${selectedOutletForModal.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Us
                  </a>
                </Button>
                <Button 
                  asChild
                  className="flex-1 btn-farm-secondary hover-farm-lift"
                >
                  <a 
                    href={getWhatsAppLink(selectedOutletForModal.phone, selectedOutletForModal.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}