import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Factory, Instagram, Facebook } from "lucide-react";
import companyLogo from 'figma:asset/2715ea9f10f8e96030195de3f98f2a6c88bafa8e.png';

export function Footer() {
  const [logoHovered, setLogoHovered] = useState(false);
  
  const outlets = [
    "Nyeri",
    "Narumoru",
    "Chaka Safari Place",
    "Chaka",
    "Kiawara",
    "Othaya",
    "Gatitu",
    "Kagumo"
  ];

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <img 
              src={companyLogo} 
              alt="First Choice Mineral Feeds Ltd" 
              className={`h-12 w-auto mb-3 brightness-0 invert cursor-pointer logo-interactive
                ${logoHovered ? 'scale-110 -rotate-2 brightness-125' : ''}
                hover:brightness-110
              `}
              onMouseEnter={() => setLogoHovered(true)}
              onMouseLeave={() => setLogoHovered(false)}
            />
            <p className="text-gray-300 mb-4 text-sm">
              Premium mineral feeds for healthier, more productive livestock.
            </p>
            
            {/* Factory Location */}
            <div className="mb-3">
              <div className="flex items-center space-x-2 text-green-400 mb-1">
                <Factory className="w-4 h-4" />
                <span className="text-white text-sm">Factory</span>
              </div>
              <p className="text-gray-300 ml-6 text-sm">Kiganjo Town</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Phone className="w-4 h-4" />
                <span>+254738464941</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Mail className="w-4 h-4" />
                <span>mineralfeeds@gmail.com</span>
              </div>
            </div>
          </div>
          
          {/* Social Media */}
          <div>
            <h3 className="text-white mb-4">Connect With Us</h3>
            <div className="space-y-3">
              <a 
                href="https://wa.me/254738464941" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-green-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center group-hover:bg-green-500 transition-colors">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">WhatsApp</p>
                  <p className="text-xs">Message us anytime</p>
                </div>
              </a>
              
              <a 
                href="https://www.facebook.com/firstchoicefeeds" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                  <Facebook className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Facebook</p>
                  <p className="text-xs">Updates & community</p>
                </div>
              </a>
              
              <a 
                href="https://www.tiktok.com/@firstchoicefeeds" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-pink-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition-colors">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">TikTok</p>
                  <p className="text-xs">Farm tips & updates</p>
                </div>
              </a>
              
              <a 
                href="https://www.instagram.com/firstchoicefeeds" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-purple-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center group-hover:from-purple-500 group-hover:to-pink-400 transition-colors">
                  <Instagram className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Instagram</p>
                  <p className="text-xs">Photos & stories</p>
                </div>
              </a>
            </div>
          </div>
          
          {/* Outlet Locations - Compact */}
          <div>
            <h3 className="text-white mb-4">Our 8 Outlets</h3>
            <div className="grid grid-cols-2 gap-2 text-gray-300 text-sm">
              {outlets.map((outlet, index) => (
                <div key={index} className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-green-400 flex-shrink-0" />
                  <span>{outlet}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2024 First Choice Mineral Feeds Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}