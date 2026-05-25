import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Phone, MessageCircle } from "lucide-react";

export function TipsSection() {
  const tips = [
    "Essential Feeding Schedule for Maximum Milk Production",
    "How to Identify Mineral Deficiencies in Your Livestock"
  ];

  return (
    <section id="tips" className="bg-gray-50 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Tips */}
          <div>
            <h2 className="text-3xl lg:text-4xl mb-8 text-gray-900">
              FEEDING TIPS & LIVESTOCK CARE
            </h2>
            
            <div className="space-y-4">
              {tips.map((tip, index) => (
                <Card key={index} className="bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <h3 className="text-lg text-gray-900 hover:text-green-600 transition-colors">
                      {tip}
                    </h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Contact */}
          <div className="lg:text-right">
            <div className="space-y-4 inline-block">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 flex items-center space-x-2 w-full sm:w-auto">
                <Phone className="w-5 h-5" />
                <span>CALL US</span>
              </Button>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3 flex items-center space-x-2 w-full sm:w-auto">
                <MessageCircle className="w-5 h-5" />
                <span>WHATSAPP</span>
              </Button>
            </div>
            
            <div className="mt-8 p-6 bg-green-50 rounded-lg">
              <h3 className="text-xl mb-4 text-gray-900">
                READY TO BOOST YOUR LIVESTOCK'S HEALTH AND PRODUCTIVITY?
              </h3>
              <p className="text-gray-600">
                Contact our experts today for personalized feeding recommendations and bulk pricing options.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}