import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-32 lg:py-48 min-h-[85vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Healthy livestock in pasture - First Choice Mineral Feeds"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/60"></div>
      </div>

      {/* Farm-themed decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-6 h-6 text-2xl opacity-30 text-white">🌾</div>
        <div className="absolute top-40 right-20 w-6 h-6 text-2xl opacity-35 text-white">🐄</div>
        <div className="absolute bottom-32 left-1/4 w-6 h-6 text-2xl opacity-30 text-white">🚜</div>
        <div className="absolute top-60 right-1/3 w-6 h-6 text-xl opacity-25 text-white">🌱</div>
        <div className="absolute bottom-20 right-10 w-6 h-6 text-xl opacity-30 text-white">🐑</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Statement */}
          <div className="animate-fade-in-up">
            <h1 className="text-5xl lg:text-7xl xl:text-8xl mb-8 leading-tight text-white drop-shadow-2xl">
              MINERAL FEEDS FOR HEALTHIER, PRODUCTIVE LIVESTOCK
            </h1>
            
            {/* Subtle accent line */}
            <div className="w-32 h-1 bg-gradient-to-r from-green-400 to-yellow-400 mx-auto mb-8 rounded-full shadow-lg"></div>
            
            {/* Supporting tagline for balance */}
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-lg">
              Trusted by farmers across Central Kenya since 2017
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}