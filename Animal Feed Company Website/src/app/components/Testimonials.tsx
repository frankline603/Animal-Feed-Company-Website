import { Check, Award, Users, MapPin } from "lucide-react";

export function Testimonials() {
  const achievements = [
    {
      icon: <Award className="w-5 h-5" />,
      text: "KEBS CERTIFIED QUALITY"
    },
    {
      icon: <Users className="w-5 h-5" />,
      text: "10,000+ SATISFIED FARMERS"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      text: "8 OUTLETS ACROSS CENTRAL KENYA"
    }
  ];

  return (
    <section className="bg-gradient-to-r from-gray-50 to-green-50 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Testimonial */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-green-600 rounded-full opacity-20"></div>
            <div className="bg-white p-8 rounded-xl shadow-lg relative">
              <div className="text-6xl text-green-600 mb-4 opacity-20">"</div>
              <blockquote className="text-xl lg:text-2xl text-gray-700 italic mb-6 leading-relaxed relative -mt-8">
                Since switching to First Choice Mineral Feeds, our dairy cows' milk production has increased by 30%. The quality consistency and the convenience of having an outlet in Nyeri Town makes them our go-to supplier.
              </blockquote>
              <cite className="text-gray-600 not-italic font-medium">
                — MARY WANJIKU, DAIRY FARMER, NYERI
              </cite>
            </div>
            
            <div className="mt-6 p-6 bg-white rounded-xl shadow-md border border-green-100">
              <h4 className="text-lg mb-4 text-gray-900 flex items-center">
                <Check className="w-5 h-5 mr-2 text-green-600" />
                Why Farmers Choose Us:
              </h4>
              <div className="grid grid-cols-1 gap-3 text-gray-700">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Consistent quality across all product batches</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Competitive bulk pricing for large farms</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Technical support from our nutrition experts</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Convenient outlet locations across Central Kenya</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Achievements */}
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex items-center space-x-4">
                <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-full p-3 text-white shadow-lg">
                  {achievement.icon}
                </div>
                <span className="text-lg text-gray-900 font-medium">{achievement.text}</span>
              </div>
            ))}
            
            <div className="mt-6 p-8 bg-white rounded-xl shadow-md border-l-4 border-green-600">
              <h4 className="text-xl mb-4 text-gray-900">Our Commitment</h4>
              <p className="text-gray-600 leading-relaxed">
                From our factory in Kiganjo Town to our outlets across Central Kenya, 
                we're committed to providing farmers with the highest quality mineral 
                feeds at affordable prices. Every bag is formulated with precision 
                and tested to meet international standards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}