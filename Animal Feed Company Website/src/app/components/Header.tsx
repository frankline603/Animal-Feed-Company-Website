import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import companyLogo from 'figma:asset/2715ea9f10f8e96030195de3f98f2a6c88bafa8e.png';
import { 
  Home, 
  Award,
  ShoppingBag,
  Phone,
  MapPin,
  Star
} from "lucide-react";

interface HeaderProps {
  onNavigate?: (page: string) => void;
  currentPage?: string;
}

export function Header({ onNavigate, currentPage = 'home' }: HeaderProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    } else {
      // Fallback for anchor navigation
      const element = document.getElementById(page);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isScrolled = scrollY > 50;

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-farm-large border-b-2 border-[var(--farm-green)]/20' 
        : 'bg-gradient-to-b from-white/98 via-white/95 to-white/90 backdrop-blur-sm shadow-farm-soft'
    }`}>
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-farm-pattern opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--farm-green)]/5 via-transparent to-[var(--farm-brown)]/5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex items-center justify-between transition-all duration-500 ${
          isScrolled ? 'h-20 py-3' : 'h-28 py-4'
        }`}>
          
          {/* Optimized Logo Section - Better Proportioned */}
          <div className="flex-shrink-0 relative">
            <a 
              href="#" 
              className="block relative group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={handleLogoClick}
            >
              {/* Enhanced Logo Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r from-[var(--farm-green)]/30 via-[var(--farm-gold)]/20 to-[var(--farm-green)]/30 rounded-xl blur-xl transition-all duration-700 ${
                isHovered ? 'scale-125 opacity-100' : 'scale-110 opacity-50'
              }`}></div>
              
              {/* Logo Container with Better Proportions */}
              <div className={`relative p-3 rounded-xl transition-all duration-500 flex items-center space-x-4 ${
                isHovered ? 'bg-gradient-to-br from-white/50 to-[var(--farm-green-light)]/30 shadow-farm-glow scale-105' : 'bg-white/20 shadow-farm-medium'
              }`}>
                {/* Additional Background Highlight */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--farm-green)]/8 via-white/15 to-[var(--farm-brown)]/8 rounded-xl"></div>
                
                {/* Logo Image - Larger and Clearer */}
                <img 
                  src={companyLogo} 
                  alt="First Choice Mineral Feeds Ltd" 
                  className={`cursor-pointer transition-all duration-500 transform relative z-10 ${
                    isScrolled ? 'h-14 sm:h-16' : 'h-16 sm:h-20'
                  } w-auto
                    ${isLoaded ? 'opacity-100 scale-100 animate-fade-in-up' : 'opacity-0 scale-95'}
                    ${isHovered ? 'logo-sparkle filter brightness-110 saturate-115' : 'logo-float'}
                  `}
                  style={{
                    filter: isHovered ? 
                      'drop-shadow(0 0 20px rgba(34, 197, 94, 0.8)) drop-shadow(0 0 35px rgba(245, 158, 11, 0.5)) drop-shadow(0 6px 25px rgba(0, 0, 0, 0.15))' : 
                      'drop-shadow(0 6px 16px rgba(34, 197, 94, 0.4)) drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))',
                    imageRendering: 'crisp-edges'
                  }}
                />
                
                {/* Compact Company Name - Inline with Logo - Larger & Clearer */}
                <div className={`hidden sm:block transition-all duration-500 ${
                  isScrolled ? 'opacity-90 scale-95' : 'opacity-100 scale-100'
                }`}>
                  <div className="text-left">
                    <p className={`font-bold text-[var(--farm-green-dark)] tracking-tight leading-tight ${
                      isScrolled ? 'text-sm' : 'text-base'
                    }`}>
                      FIRST CHOICE
                    </p>
                    <p className={`text-[var(--farm-brown)] font-medium leading-tight ${
                      isScrolled ? 'text-xs' : 'text-sm'
                    }`}>
                      MINERAL FEEDS LTD
                    </p>
                  </div>
                </div>
                
                {/* Extra Sparkle Effects for Logo */}
                {isHovered && (
                  <>
                    <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-[var(--farm-gold)] rounded-full animate-ping"></div>
                    <div className="absolute bottom-1 left-1 w-1 h-1 bg-[var(--farm-green)] rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute top-1/2 left-0 w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  </>
                )}
              </div>
            </a>
          </div>
          
          {/* Enhanced Navigation */}
          <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
            {[
              { name: 'HOME', page: 'home', icon: <Home className="w-4 h-4" /> },
              { name: 'ABOUT US', page: 'about', icon: <Award className="w-4 h-4" /> },
              { name: 'PRODUCTS', page: 'products', icon: <ShoppingBag className="w-4 h-4" /> },
              { name: 'OUTLETS', page: 'outlets', icon: <MapPin className="w-4 h-4" /> },
              { name: 'TIPS', page: 'tips', icon: <Star className="w-4 h-4" /> }
            ].map((item, index) => (
              <div key={item.name} className="relative group">
                <a 
                  href="#" 
                  onClick={(e) => handleNavClick(item.page, e)}
                  className={`nav-link relative px-4 py-2.5 rounded-full transition-all duration-500 flex items-center space-x-2 hover-farm-lift group ${
                    isScrolled ? 'text-sm' : 'text-base'
                  } ${currentPage === item.page ? 'text-[var(--farm-green-dark)] bg-[var(--farm-green-light)]/50' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Navigation Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--farm-green)]/10 to-[var(--farm-sage)]/10 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"></div>
                  
                  {/* Navigation Content */}
                  <div className="relative z-10 flex items-center space-x-2">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                      {item.icon}
                    </div>
                    <span className="font-medium text-[var(--farm-earth)] group-hover:text-[var(--farm-green-dark)] transition-colors duration-300">
                      {item.name}
                    </span>
                  </div>
                  
                  {/* Active/Hover Indicator */}
                  <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[var(--farm-green)] to-[var(--farm-sage)] group-hover:w-full transition-all duration-300 rounded-full ${
                    currentPage === item.page ? 'w-full' : 'w-0'
                  }`}></div>
                </a>
              </div>
            ))}
          </nav>

          {/* Enhanced CTA Section */}
          <div className="flex items-center space-x-3">
            {/* Contact Button */}
            <Button 
              onClick={(e) => handleNavClick('outlets', e)}
              className={`btn-farm-primary hover-farm-lift group transition-all duration-300 ${
              isScrolled ? 'px-4 py-2.5 text-sm' : 'px-5 py-3 text-base'
            }`}>
              <Phone className="w-4 h-4 mr-2 transition-transform group-hover:rotate-12" />
              <span className="hidden sm:inline">Contact Us</span>
              <span className="sm:hidden">Call</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button className="md:hidden btn-farm-secondary p-2 hover-farm-lift">
              <div className="space-y-1">
                <div className="w-4 h-0.5 bg-[var(--farm-earth)] transition-all"></div>
                <div className="w-4 h-0.5 bg-[var(--farm-earth)] transition-all"></div>
                <div className="w-4 h-0.5 bg-[var(--farm-earth)] transition-all"></div>
              </div>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Enhancement Bar */}
      <div className={`h-1 bg-gradient-to-r from-[var(--farm-green)] via-[var(--farm-gold)] to-[var(--farm-sage)] transition-all duration-500 ${
        isScrolled ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
      </div>
    </header>
  );
}