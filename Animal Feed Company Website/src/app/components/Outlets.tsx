import { Card, CardContent } from "./ui/card";
import { MapPin, Factory } from "lucide-react";

export function Outlets() {
  const outlets = [
    { name: "Narommoru Town", type: "outlet" },
    { name: "Chaka Town", type: "outlet" },
    { name: "Nyeri Town", type: "outlet" },
    { name: "Kiawara Town", type: "outlet" },
    { name: "Othaya Town", type: "outlet" },
    { name: "Kagumo Town", type: "outlet" }
  ];

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl mb-8 text-gray-900">
          OUTLETS
        </h2>
        
        <p className="text-gray-600 text-lg mb-8 max-w-3xl">
          Serving farmers across Central Kenya with 8 conveniently located outlets and our manufacturing facility.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-green-50 rounded-lg p-4 text-center border border-green-100">
            <Factory className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <p className="text-sm text-green-700">Kiganjo Factory</p>
          </div>
          
          {outlets.map((location, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4 text-center border">
              <MapPin className="w-8 h-8 mx-auto mb-2 text-gray-600" />
              <p className="text-sm text-gray-700">{location.name}</p>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center bg-gray-50 rounded-lg p-6">
          <div className="text-center">
            <div className="text-3xl mb-1 text-green-600">8</div>
            <div className="text-sm text-gray-600">Outlets</div>
          </div>
          <div className="hidden sm:block text-gray-300">•</div>
          <div className="text-center">
            <div className="text-3xl mb-1 text-green-600">1</div>
            <div className="text-sm text-gray-600">Factory</div>
          </div>
          <div className="hidden sm:block text-gray-300">•</div>
          <div className="text-center">
            <div className="text-3xl mb-1 text-green-600">10K+</div>
            <div className="text-sm text-gray-600">Farmers Served</div>
          </div>
        </div>
      </div>
    </section>
  );
}