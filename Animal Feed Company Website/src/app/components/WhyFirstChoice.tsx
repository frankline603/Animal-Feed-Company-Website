import { Button } from "./ui/button";

export function WhyFirstChoice() {
  const features = [
    {
      title: "Consistent Quality",
      description: "Consistent quality across all product batches",
      color: "green"
    },
    {
      title: "Competitive Pricing",
      description: "Competitive bulk pricing for large farms",
      color: "blue"
    },
    {
      title: "Technical Support",
      description: "Technical support from our nutrition experts",
      color: "orange"
    },
    {
      title: "Convenient Locations",
      description: "Convenient outlet locations across Central Kenya",
      color: "purple"
    }
  ];

  return (
    <section id="about" className="bg-pasture py-16 lg:py-24 relative overflow-hidden">
      {/* Farm background pattern */}
      <div className="absolute inset-0 bg-grain-texture opacity-40"></div>
      
      {/* Decorative farm elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 right-10 text-4xl opacity-10 animate-gentle-float">🌾</div>
        <div className="absolute bottom-20 left-10 text-3xl opacity-15 animate-gentle-float" style={{animationDelay: '2s'}}>🐄</div>
        <div className="absolute top-1/2 right-1/4 text-2xl opacity-10 animate-gentle-float" style={{animationDelay: '1s'}}>🚜</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          {/* Hero badge */}
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border-2 border-green-200 rounded-full px-6 py-3 mb-8 shadow-farm-soft">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-semibold text-green-800">Why Farmers Choose Us</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl mb-6 text-gradient-farm">
            WHY FARMERS CHOOSE US
          </h2>
          
          <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed mb-12">
            For over a decade, farmers across Central Kenya have trusted First Choice Mineral Feeds to deliver 
            exceptional nutrition for their livestock. Our commitment to quality, innovation, and farmer success 
            sets us apart in the animal feed industry.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="card-farm hover-farm-lift p-8 text-center animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}