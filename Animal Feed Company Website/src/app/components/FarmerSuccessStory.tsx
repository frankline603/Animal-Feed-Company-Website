import { ImageWithFallback } from './figma/ImageWithFallback';
import { Quote, Star, TrendingUp, Award, Instagram } from 'lucide-react';

export function FarmerSuccessStory() {
  return (
    <section className="py-16 bg-harvest relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grain-texture opacity-30"></div>
      
      {/* Decorative farm elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 left-10 text-3xl opacity-10 animate-gentle-float">🌾</div>
        <div className="absolute bottom-20 right-10 text-2xl opacity-15 animate-gentle-float" style={{animationDelay: '2s'}}>🐄</div>
        <div className="absolute top-1/3 right-1/4 text-xl opacity-10 animate-gentle-float" style={{animationDelay: '1s'}}>🚜</div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border-2 border-green-200 rounded-full px-6 py-3 mb-6 shadow-farm-soft">
            <Award className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-green-800">Success Story</span>
          </div>
          <h2 className="text-3xl lg:text-4xl mb-4 text-gradient-farm">
            A FARMER'S SUCCESS STORY
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real results from farmers who trust First Choice Mineral Feeds
          </p>
        </div>

        {/* Success Story Card */}
        <div className="card-farm-featured p-8 lg:p-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Farmer Image */}
            <div className="lg:col-span-1">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-farm-large">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1673009179570-bbe962cd1703?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YW4lMjBmYXJtZXIlMjBzdWNjZXNzJTIwZGFpcnklMjBjYXR0bGV8ZW58MXx8fHwxNzU1MzYzMjIxfDA&ixlib=rb-4.1.0&q=40&w=400"
                    alt="Successful farmer with cattle"
                    className="w-full h-64 lg:h-80 object-cover"
                    loading="lazy"
                  />
                </div>
                {/* Success Badge */}
                <div className="absolute -bottom-4 -right-4 bg-green-500 text-white rounded-full p-3 shadow-farm-medium animate-crop-grow">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quote */}
              <div className="relative">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-green-500 opacity-50" />
                <blockquote className="text-lg lg:text-xl text-gray-700 leading-relaxed italic pl-6">
                  "Since switching to First Choice feeds 3 years ago, my dairy production has increased by 40%. 
                  The consistent quality and expert nutritional guidance have transformed my farm. My cows are healthier, 
                  and my profits have never been better!"
                </blockquote>
              </div>

              {/* Farmer Details */}
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Samuel Kariuki</h4>
                  <p className="text-gray-600">Dairy Farmer, Nyeri County</p>
                </div>
                <div className="flex gap-1 ml-auto">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
              </div>

              {/* Success Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-green-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">40%</div>
                  <div className="text-sm text-gray-600">Milk Production Increase</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">3</div>
                  <div className="text-sm text-gray-600">Years with First Choice</div>
                </div>
                <div className="text-center col-span-2 sm:col-span-1">
                  <div className="text-2xl font-bold text-green-600">50+</div>
                  <div className="text-sm text-gray-600">Healthy Cattle</div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-8 pt-6 border-t border-green-200 text-center">
            <p className="text-gray-700 mb-5 font-medium">
              Share Your Success Story With Us
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://www.instagram.com/firstchoicefeeds" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white px-6 py-3 rounded-lg font-medium shadow-farm-medium transition-all duration-300 hover-farm-lift"
              >
                <Instagram className="w-5 h-5" />
                <span>Share on Instagram</span>
              </a>
              
              <a 
                href="https://www.tiktok.com/@firstchoicefeeds" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium shadow-farm-medium transition-all duration-300 hover-farm-lift"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
                <span>Share on TikTok</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}