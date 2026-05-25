import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CheckCircle, Award, Users, Leaf } from "lucide-react";

export function Commitment() {
  const commitments = [
    {
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
      title: "Quality Assurance",
      description:
        "Every feed batch undergoes rigorous testing to ensure optimal nutrition for your livestock.",
    },
    {
      icon: <Award className="w-8 h-8 text-green-600" />,
      title: "Expert Formulation",
      description:
        "Scientifically formulated feeds designed by animal nutrition experts for maximum growth and health.",
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Farmer Support",
      description:
        "Dedicated team providing ongoing guidance and support to help your farming operations thrive.",
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      title: "Sustainable Practices",
      description:
        "Committed to environmentally responsible manufacturing and sourcing practices.",
    },
  ];

  return (
    <section className="py-20 bg-pasture relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-farm-pattern opacity-30"></div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="mb-6 text-gradient-farm">
            Our Commitment to Excellence
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
            For over two decades, First Choice Mineral Feeds Ltd
            has been Central Kenya's trusted partner in
            livestock nutrition. Our commitment goes beyond just
            providing quality feeds—we're dedicated to
            empowering farmers and transforming lives across our
            communities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Section */}
          <div className="relative animate-gentle-float">
            <div className="relative rounded-2xl overflow-hidden shadow-farm-large">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=40"
                alt="First Choice Mineral Feeds factory and team"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            {/* Floating stats */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-farm-medium p-4 animate-crop-grow">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  2010
                </div>
                <div className="text-sm text-gray-600">
                  Established
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-farm-medium p-4 animate-crop-grow">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  Central
                </div>
                <div className="text-sm text-gray-600">
                  Kenya Focus
                </div>
              </div>
            </div>
          </div>

          {/* Commitments Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {commitments.map((commitment, index) => (
              <div
                key={index}
                className="card-farm p-6 text-center hover-farm-lift"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex justify-center mb-4">
                  {commitment.icon}
                </div>
                <h3 className="mb-3 text-gray-900">
                  {commitment.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {commitment.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-farm-medium">
          <h3 className="mb-4 text-gray-900">
            Ready to Experience the First Choice Difference?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join thousands of successful farmers across Central
            Kenya who trust First Choice Mineral Feeds for their
            livestock nutrition needs. Visit any of our 8
            outlets or contact us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-farm-primary px-8 py-3 rounded-lg font-medium">
              Find Nearest Outlet
            </button>
            <button className="btn-farm-secondary px-8 py-3 rounded-lg font-medium">
              Contact Us Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}