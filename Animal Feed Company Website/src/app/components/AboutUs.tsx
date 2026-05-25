import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  Users, 
  Target, 
  Heart, 
  Award, 
  Factory, 
  Shield, 
  TrendingUp,
  MapPin,
  Calendar,
  Star,
  CheckCircle2,
  Crown,
  Handshake,
  ArrowRight
} from "lucide-react";

export function AboutUs({ onNavigate }: { onNavigate: (page: string) => void }) {
  const coreValues = [
    {
      icon: <Heart className="w-8 h-8 text-[var(--farm-red)]" />,
      title: "Farmer-First Approach",
      description: "Every decision we make prioritizes our farming community's success."
    },
    {
      icon: <Shield className="w-8 h-8 text-[var(--farm-green)]" />,
      title: "Quality Assurance",
      description: "Rigorous testing ensures every product meets the highest standards."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[var(--farm-brown)]" />,
      title: "Continuous Innovation",
      description: "Constantly improving formulations for better animal health."
    }
  ];

  const achievements = [
    "Kenya's Leading Animal Feed Manufacturer",
    "Over 150,000 Satisfied Farmers Served",
    "10 Years of Industry Excellence",
    "8 Strategic Outlet Locations"
  ];

  return (
    <div className="bg-gradient-to-b from-[var(--farm-warm-white)] via-[var(--farm-cream)] to-[var(--farm-green-light)] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-8 lg:py-12 bg-field-gradient overflow-hidden">
        <div className="absolute inset-0 bg-farm-pattern opacity-30"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-3 bg-[var(--farm-green)] text-white hover:bg-[var(--farm-green-dark)] px-6 py-3 animate-gentle-float">
              <Calendar className="w-5 h-5 mr-2" />
              Serving Farmers Since 2017
            </Badge>
            <h1 className="text-3xl lg:text-4xl mb-3 text-gradient-farm animate-fade-in-up">
              About First Choice Mineral Feeds
            </h1>
            <p className="text-base lg:text-lg text-[var(--farm-earth)] mb-5 max-w-3xl mx-auto leading-relaxed">
              For over 10 years, we've been Kenya's trusted partner in animal nutrition, 
              helping farmers achieve exceptional livestock health and productivity.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-farm-soft hover-farm-lift">
                <Factory className="w-5 h-5 text-[var(--farm-brown)] mr-2" />
                <span className="font-medium">Kiganjo Factory</span>
              </div>
              <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-farm-soft hover-farm-lift">
                <MapPin className="w-5 h-5 text-[var(--farm-green)] mr-2" />
                <span className="font-medium">8 Outlets</span>
              </div>
              <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-farm-soft hover-farm-lift">
                <Users className="w-5 h-5 text-[var(--farm-red)] mr-2" />
                <span className="font-medium">150,000+ Farmers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-[var(--farm-brown)] text-white hover:bg-[var(--farm-brown-dark)]">
                <Crown className="w-4 h-4 mr-2" />
                Our Founder
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-earth">
                Visionary Leadership That Started It All
              </h2>
            </div>
            
            <Card className="card-farm-featured overflow-hidden max-w-4xl mx-auto">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face&q=40"
                      alt="Founder of First Choice Mineral Feeds"
                      className="w-full h-80 lg:h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <div className="flex items-center mb-2">
                        <Crown className="w-6 h-6 mr-2 text-[var(--farm-green)]" />
                        <span className="text-sm font-medium bg-[var(--farm-green)] px-3 py-1 rounded-full">Founder & CEO</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <h3 className="text-3xl font-bold mb-4 text-gradient-farm">
                      [Founder's Name]
                    </h3>
                    <p className="text-lg text-[var(--farm-earth)] mb-6 leading-relaxed">
                      "With a deep passion for agriculture and a vision to transform animal nutrition in Kenya, 
                      our founder established First Choice Mineral Feeds in 2017. Starting from humble beginnings 
                      with a simple mission: to provide farmers with the highest quality feeds at affordable prices."
                    </p>
                    <p className="text-[var(--farm-earth)] mb-6">
                      Through unwavering dedication to quality and service, he built First Choice into Kenya's 
                      most trusted animal feed manufacturer, personally visiting farms and understanding farmers' needs.
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-sm text-[var(--farm-green)]">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>Founded 2017</span>
                      </div>
                      <div className="flex items-center text-sm text-[var(--farm-brown)]">
                        <Award className="w-4 h-4 mr-1" />
                        <span>10 Years Leadership</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story - Brief */}
      <section className="py-20 bg-harvest">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Badge className="bg-[var(--farm-green)] text-white hover:bg-[var(--farm-green-dark)]">
                  Our Story
                </Badge>
                <h2 className="text-3xl lg:text-4xl text-gradient-farm">
                  From Vision to Industry Leadership
                </h2>
                <div className="space-y-4 text-[var(--farm-earth)] text-lg leading-relaxed">
                  <p>
                    Founded in 2017 with a clear mission: provide Kenyan farmers with 
                    superior animal feeds at affordable prices. What began as a small 
                    operation has grown into Kenya's most trusted nutrition company.
                  </p>
                  <p>
                    Our Kiganjo facility combines traditional farming wisdom with modern 
                    science, serving over 150,000 farmers through 8 strategic outlets 
                    across Kenya.
                  </p>
                </div>
              </div>
              <div className="relative">
                <Card className="card-farm-featured hover-farm-lift">
                  <CardContent className="p-8">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&h=300&fit=crop&q=40"
                      alt="First Choice Mineral Feeds factory"
                      className="w-full h-64 object-cover rounded-lg mb-6"
                      loading="lazy"
                    />
                    <h3 className="text-xl mb-2 text-center">Our Kiganjo Facility</h3>
                    <p className="text-center text-[var(--farm-earth)]">
                      Where tradition meets innovation in animal nutrition
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Compact */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <Card className="card-farm-featured hover-farm-lift">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-6">
                    <Target className="w-12 h-12 text-[var(--farm-green)] animate-gentle-float" />
                  </div>
                  <h3 className="text-2xl mb-4 text-gradient-farm">Our Mission</h3>
                  <p className="text-[var(--farm-earth)] leading-relaxed">
                    To empower Kenyan farmers with superior animal nutrition products 
                    and expert guidance for healthier livestock and sustainable success.
                  </p>
                </CardContent>
              </Card>
              <Card className="card-farm-featured hover-farm-lift">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-6">
                    <Star className="w-12 h-12 text-[var(--farm-brown)] animate-gentle-float" />
                  </div>
                  <h3 className="text-2xl mb-4 text-gradient-earth">Our Vision</h3>
                  <p className="text-[var(--farm-earth)] leading-relaxed">
                    To be East Africa's most trusted animal nutrition company, 
                    setting standards for quality and contributing to regional food security.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - Simplified */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-[var(--farm-red)] text-white hover:bg-red-700">
                <Heart className="w-4 h-4 mr-2" />
                Our Values
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-earth">
                What Drives Us Every Day
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {coreValues.map((value, index) => (
                <Card key={index} 
                      className="card-farm hover-farm-lift animate-fade-in-up text-center" 
                      style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4 animate-gentle-float">
                      {value.icon}
                    </div>
                    <h3 className="text-xl mb-4">{value.title}</h3>
                    <p className="text-[var(--farm-earth)] leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements - Condensed */}
      <section className="py-20 bg-pasture">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-[var(--farm-brown)] text-white hover:bg-[var(--farm-brown-dark)]">
                <Award className="w-4 h-4 mr-2" />
                Our Achievements
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-farm">
                Trusted by Farmers Across Kenya
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <Card key={index} 
                      className="card-farm hover-farm-lift animate-fade-in-up bg-white/80" 
                      style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 flex items-center space-x-4">
                    <CheckCircle2 className="w-8 h-8 text-[var(--farm-green)] flex-shrink-0" />
                    <span className="font-medium text-[var(--farm-earth)]">
                      {achievement}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-field-gradient">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-farm">
              Join the First Choice Family
            </h2>
            <p className="text-xl text-[var(--farm-earth)] mb-8 max-w-2xl mx-auto">
              Experience the difference that 10 years of expertise and dedication 
              to farmer success can make for your livestock.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onNavigate('outlets')}
                className="btn-farm-primary px-8 py-4 rounded-full transition-all duration-300 hover-farm-lift group"
              >
                Find Your Nearest Outlet
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}