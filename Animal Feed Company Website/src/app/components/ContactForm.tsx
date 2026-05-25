import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { toast } from "sonner@2.0.3";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredOutlet: "",
    inquiryType: "",
    productCategories: [] as string[],
    message: ""
  });

  const outlets = [
    "Narommoru Town",
    "Chaka Town", 
    "Nyeri Town",
    "Kiawara Town",
    "Othaya Town",
    "Kagumo Town",
    "Factory - Kiganjo Town"
  ];

  const inquiryTypes = [
    "Product Information",
    "Bulk Pricing",
    "Nutritional Consultation",
    "Delivery Options",
    "Technical Support",
    "General Inquiry"
  ];

  const productCategories = [
    "Cattle Feeds",
    "Sheep, Goat & Camel Feeds",
    "Poultry Feeds", 
    "Raw Materials & Ingredients",
    "Mineral Supplements & Additives",
    "Forage & Roughages",
    "Molasses"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.preferredOutlet || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate form submission
    console.log("Form submitted:", formData);
    toast.success("Your inquiry has been submitted! We'll get back to you within 24 hours.");
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      preferredOutlet: "",
      inquiryType: "",
      productCategories: [],
      message: ""
    });
  };

  const handleCategoryChange = (category: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      productCategories: checked 
        ? [...prev.productCategories, category]
        : prev.productCategories.filter(c => c !== category)
    }));
  };

  return (
    <section id="contact" className="bg-gray-50 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl lg:text-4xl mb-8 text-gray-900">
              GET IN TOUCH
            </h2>
            
            <p className="text-gray-600 text-lg mb-8">
              Have questions about our products or need expert advice on livestock nutrition? 
              Our team is ready to help. Choose your preferred outlet and let us know how we can assist you.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-green-600 rounded-full p-3">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg mb-1 text-gray-900">Call Us</h3>
                  <p className="text-gray-600">+254 123 456 789</p>
                  <p className="text-sm text-gray-500">Monday - Saturday: 8:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-600 rounded-full p-3">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg mb-1 text-gray-900">Email Us</h3>
                  <p className="text-gray-600">info@firstchoicefeeds.co.ke</p>
                  <p className="text-sm text-gray-500">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-600 rounded-full p-3">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg mb-1 text-gray-900">Visit Our Outlets</h3>
                  <p className="text-gray-600">8 locations across Central Kenya</p>
                  <p className="text-sm text-gray-500">Factory in Kiganjo Town</p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-lg mb-3 text-gray-900">Why Contact Us?</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Free nutritional consultation</li>
                <li>• Custom feed formulations</li>
                <li>• Bulk pricing for large orders</li>
                <li>• Technical support from experts</li>
                <li>• Delivery coordination</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                        placeholder="+254 123 456 789"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  {/* Location and Inquiry Type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="outlet">Preferred Outlet *</Label>
                      <Select value={formData.preferredOutlet} onValueChange={(value) => setFormData(prev => ({...prev, preferredOutlet: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select outlet" />
                        </SelectTrigger>
                        <SelectContent>
                          {outlets.map((outlet) => (
                            <SelectItem key={outlet} value={outlet}>
                              {outlet}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="inquiryType">Inquiry Type</Label>
                      <Select value={formData.inquiryType} onValueChange={(value) => setFormData(prev => ({...prev, inquiryType: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {inquiryTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Product Categories */}
                  <div>
                    <Label>Product Categories of Interest</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                      {productCategories.map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox
                            id={category}
                            checked={formData.productCategories.includes(category)}
                            onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                          />
                          <Label htmlFor={category} className="text-sm cursor-pointer">
                            {category}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({...prev, message: e.target.value}))}
                      placeholder="Tell us about your livestock, current feeding program, or specific questions..."
                      rows={4}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>

                  <p className="text-sm text-gray-500 text-center">
                    * Required fields. We respect your privacy and will never share your information.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}