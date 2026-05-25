import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { 
  Lightbulb, 
  Calendar, 
  Heart, 
  Shield, 
  Thermometer,
  Droplets,
  Wheat,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Leaf,
  Sun,
  Cloud,
  Snowflake,
  Sunrise,
  BookOpen,
  Target,
  Award,
  Users,
  Star,
  ArrowRight,
  Info,
  Zap,
  Package,
  Eye,
  Syringe,
  PiggyBank,
  Beef,
  X
} from "lucide-react";

interface TipsPageProps {
  onNavigate?: (page: string) => void;
}

export function TipsPage({ onNavigate }: TipsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('feeding');
  const [expandedTip, setExpandedTip] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const categories = [
    {
      id: 'feeding',
      name: 'Feeding Best Practices',
      icon: <Wheat className="w-6 h-6" />,
      color: 'from-[var(--farm-green)] to-[var(--farm-green-dark)]',
      description: 'Essential feeding guidelines for optimal livestock nutrition'
    },
    {
      id: 'health',
      name: 'Animal Health',
      icon: <Heart className="w-6 h-6" />,
      color: 'from-[var(--farm-red)] to-red-700',
      description: 'Health monitoring and disease prevention strategies'
    },
    {
      id: 'cattle',
      name: 'Cattle Care',
      icon: <Beef className="w-6 h-6" />,
      color: 'from-amber-700 to-amber-900',
      description: 'Dairy and beef cattle feeding programs and fattening systems'
    },
    {
      id: 'pig',
      name: 'Pig Care',
      icon: <PiggyBank className="w-6 h-6" />,
      color: 'from-pink-600 to-pink-800',
      description: 'Comprehensive pig feeding regime and management'
    },
    {
      id: 'poultry',
      name: 'Poultry Care',
      icon: <Syringe className="w-6 h-6" />,
      color: 'from-orange-600 to-orange-800',
      description: 'Complete poultry vaccination schedules and care'
    },
    {
      id: 'seasonal',
      name: 'Seasonal Care',
      icon: <Calendar className="w-6 h-6" />,
      color: 'from-[var(--farm-brown)] to-[var(--farm-brown-dark)]',
      description: 'Season-specific management and feeding adjustments'
    },
    {
      id: 'storage',
      name: 'Feed Storage',
      icon: <Package className="w-6 h-6" />,
      color: 'from-purple-600 to-purple-800',
      description: 'Proper storage techniques to maintain feed quality'
    },
    {
      id: 'expert',
      name: 'Expert Advice',
      icon: <Award className="w-6 h-6" />,
      color: 'from-emerald-600 to-emerald-800',
      description: 'Professional insights from our animal nutrition experts'
    }
  ];

  const tips = {
    feeding: [
      {
        id: 'feeding-1',
        title: 'Maintain Consistent Feeding Times',
        level: 'Essential',
        summary: 'Feed your livestock at the same times daily to establish routine and improve digestion.',
        content: 'Animals thrive on routine. Feeding at consistent times (morning and evening for most livestock) helps regulate their digestive systems, reduces stress, and improves feed conversion efficiency. Avoid sudden changes in feeding schedule as this can lead to digestive upset and reduced productivity.',
        tips: [
          'Feed dairy cows 2-3 times daily at consistent intervals',
          'Provide fresh water immediately after each feeding',
          'Allow 10-15 minutes between different feed types',
          'Monitor animal behavior to identify optimal feeding times'
        ],
        icon: <Clock className="w-8 h-8 text-[var(--farm-green)]" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'feeding-2',
        title: 'Calculate Proper Feed Quantities',
        level: 'Important',
        summary: 'Use body weight and production targets to determine accurate feed amounts.',
        content: 'Overfeeding wastes money and can cause health issues, while underfeeding reduces productivity. Calculate feed requirements based on animal weight, age, production level, and activity. Adult dairy cows typically need 2-4% of their body weight in dry matter daily.',
        tips: [
          'Weigh animals regularly to adjust feed quantities',
          'Consider pregnancy and lactation requirements',
          'Adjust amounts based on body condition scoring',
          'Account for seasonal variations in nutritional needs'
        ],
        icon: <Target className="w-8 h-8 text-[var(--farm-brown)]" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'feeding-3',
        title: 'Ensure Fresh, Clean Water Access',
        level: 'Critical',
        summary: 'Provide unlimited access to clean, fresh water for optimal health and production.',
        content: 'Water is the most important nutrient. Animals need 3-5 liters of water per kg of dry matter consumed. Poor water quality or limited access significantly impacts feed intake, milk production, and overall health.',
        tips: [
          'Check water sources daily for cleanliness',
          'Ensure adequate water flow rates',
          'Clean water troughs weekly minimum',
          'Test water quality quarterly for contaminants'
        ],
        icon: <Droplets className="w-8 h-8 text-blue-600" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'feeding-4',
        title: 'Gradual Feed Transitions',
        level: 'Important',
        summary: 'Change feeds gradually over 7-10 days to avoid digestive upset.',
        content: 'Sudden feed changes can cause acidosis, bloat, and reduced intake. When switching feeds, gradually increase the new feed while decreasing the old feed over a week to 10 days.',
        tips: [
          'Start with 25% new feed, 75% old feed',
          'Increase new feed by 25% every 2-3 days',
          'Monitor animals closely during transition',
          'Extend transition period if animals show stress signs'
        ],
        icon: <TrendingUp className="w-8 h-8 text-[var(--farm-red)]" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40'
      }
    ],
    health: [
      {
        id: 'health-1',
        title: 'Daily Health Monitoring',
        level: 'Essential',
        summary: 'Observe animals daily for early detection of health issues.',
        content: 'Early detection of health problems can save lives and money. Look for changes in appetite, behavior, milk production, body temperature, and physical appearance. Healthy animals are alert, have good appetites, and show normal behavior patterns.',
        tips: [
          'Check eyes for brightness and clarity',
          'Monitor nose for discharge or excessive moisture',
          'Observe walking patterns and posture',
          'Note changes in eating and drinking habits'
        ],
        icon: <Eye className="w-8 h-8 text-[var(--farm-red)]" />,
        image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'health-2',
        title: 'Vaccination Schedule Management',
        level: 'Critical',
        summary: 'Maintain regular vaccination programs to prevent common diseases.',
        content: 'Prevention is always better than treatment. Work with a veterinarian to develop appropriate vaccination schedules based on local disease risks, animal age, and production system.',
        tips: [
          'Keep detailed vaccination records',
          'Follow manufacturer storage guidelines for vaccines',
          'Use proper injection techniques and sites',
          'Monitor animals for adverse reactions post-vaccination'
        ],
        icon: <Shield className="w-8 h-8 text-[var(--farm-green)]" />,
        image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'health-3',
        title: 'Temperature Monitoring',
        level: 'Important',
        summary: 'Regular temperature checks help identify illness early.',
        content: 'Normal body temperatures: Cattle 38.5-39.5°C, Sheep/Goats 38.5-40°C, Poultry 40.5-42°C. Significant deviations indicate potential health issues requiring immediate attention.',
        tips: [
          'Use digital thermometers for accuracy',
          'Check temperatures when animals appear unwell',
          'Record temperatures for sick animals twice daily',
          'Contact veterinarian for persistent fever'
        ],
        icon: <Thermometer className="w-8 h-8 text-orange-600" />,
        image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop&q=40'
      }
    ],
    cattle: [
      {
        id: 'cattle-1',
        title: 'Dairy Meal Feeding Regime',
        level: 'Critical',
        summary: 'Production-based feeding program for dairy cattle - adjust feed quantities based on pregnancy stage and milk production levels.',
        content: 'Dairy cattle have varying nutritional needs depending on their reproductive status and milk production. This feeding program ensures optimal nutrition for pregnant cows and lactating dairy animals, maximizing milk yield while maintaining cow health.',
        tips: [
          'Last 2 months of pregnancy: Feed 2 kg per day to support fetal development',
          'Milk production up to 15 liters/day: Provide 300g of feed per liter produced',
          'Milk production up to 20 liters/day: Increase to 400g of feed per liter produced',
          'Milk production up to 25 liters/day: Provide 450g of feed per liter produced',
          'Always provide unlimited access to clean, fresh water',
          'Monitor body condition score and adjust feeding if needed',
          'Ensure gradual transitions when changing feed formulations'
        ],
        icon: <Droplets className="w-8 h-8 text-blue-600" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40',
        detailedTable: true
      },
      {
        id: 'cattle-2',
        title: '90-Day Intensive Feedlot Fattening System',
        level: 'Critical',
        summary: 'Complete 90-day intensive cattle finishing system - ideal entry weight 250-280 kg for optimal growth and finishing.',
        content: 'Feedlotting is an intensive cattle finishing system designed to rapidly improve body condition, muscle growth, and fat cover within 90 days. This system is highly effective for achieving market weight and superior carcass quality. Best suited for healthy cattle in moderate condition from breeds like Boran, Sahiwal, Zebu, and crossbreeds.',
        tips: [
          'Entry weight: 250-280 kg is ideal for efficient weight gain',
          'Quarantine period: 7 days with health checks, deworming, and disease control',
          'Full concentrate option: 8 kg/day of Cattle Fattener (high energy, rapid growth)',
          'Mixed ration option: 4 kg/day Cattle Fattener + 4 kg/day hay/green fodder (balanced fiber)',
          'Water: Clean, fresh water must be available at all times',
          'Housing: Well-drained pens with adequate space, ventilation, and shade',
          'Duration: 90 days of intensive feeding to market weight',
          'Monitor health daily - confined systems require vigilant disease management'
        ],
        icon: <Beef className="w-8 h-8 text-amber-700" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40',
        detailedTable: true
      },
      {
        id: 'cattle-3',
        title: 'Selecting Cattle for Feedlot Fattening',
        level: 'Essential',
        summary: 'Key physical and health indicators for identifying cattle with optimal fattening potential.',
        content: 'Not all cattle are suitable for intensive feedlot fattening. Success depends on selecting animals with the right physical characteristics, health status, and temperament. Proper selection ensures efficient feed conversion and profitable outcomes.',
        tips: [
          'Frame size: Medium to large frame with strong bones and long body',
          'Body condition: BCS 2.0-3.0 (moderate but not emaciated or over-conditioned)',
          'Structure: Straight, strong backline from shoulder to rump',
          'Chest: Wide chest with deep body and good heart girth',
          'Rumen: Well-developed rumen area (left side slightly rounded, not bloated)',
          'Muscle potential: Visible muscle expression in hindquarters, thighs, shoulders',
          'Legs: Straight legs, clean joints, no lameness',
          'Health: Bright eyes, smooth coat, no discharge, normal breathing',
          'Appetite: Readily feeds during observation',
          'Age: 2-4 years for best finishing performance',
          'Temperament: Calm animals feed consistently and convert better',
          'Avoid: Chronic disease, recurrent diarrhea, labored breathing, old fractures, swellings'
        ],
        icon: <Eye className="w-8 h-8 text-[var(--farm-green)]" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'cattle-4',
        title: 'Expected Feedlot Outcomes & Management',
        level: 'Important',
        summary: 'Performance expectations and management best practices for 90-day feedlot systems.',
        content: 'With proper management, feedlot cattle show significant improvements in body condition, daily weight gain, and carcass quality compared to pasture-raised animals. Success requires consistent feeding, health monitoring, and proper housing.',
        tips: [
          'Improved body condition and fat cover',
          'Faster daily weight gain compared to grazing',
          'Better carcass quality (muscle tone, dressing percentage)',
          'More uniform finishing across the group',
          'Maintain consistent feeding times and quantities',
          'Prevent digestive upsets through gradual feed changes',
          'Provide shade and proper ventilation to reduce heat stress',
          'Regular observation for early disease detection',
          'Keep detailed records of feed intake and weight gain',
          'Ensure adequate space to reduce stress and competition'
        ],
        icon: <TrendingUp className="w-8 h-8 text-[var(--farm-brown)]" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40'
      }
    ],
    pig: [
      {
        id: 'pig-1',
        title: 'Complete Pig Feeding Regime (0-30 Weeks)',
        level: 'Critical',
        summary: 'Comprehensive feeding schedule from birth to market weight - 1 pig consumes approximately 400 kg (8 × 50 kg bags) in 30 weeks.',
        content: 'Proper pig nutrition is essential for optimal growth and profitability. Follow this age-specific feeding program to ensure your pigs receive appropriate nutrition at each growth stage. Monitor body weight regularly and adjust quantities as needed.',
        tips: [
          '0-8 weeks (up to 12 kg): Feed 0.5 kg/day of Sow & Weaner Meal',
          '8-10 weeks (12-15 kg): Increase to 0.7 kg/day of Sow & Weaner Meal',
          '10-12 weeks (15-20 kg): Feed 1.0 kg/day of Sow & Weaner Meal',
          '12-16 weeks (20-40 kg): Switch to 2.0 kg/day of Pig Finisher',
          '16-18 weeks (40-50 kg): Increase to 2.5 kg/day of Pig Finisher',
          '18-24 weeks (50-80 kg): Feed 3.0 kg/day of Pig Finisher',
          '24-30 weeks (target 130 kg): Continue Pig Finisher until market weight'
        ],
        icon: <PiggyBank className="w-8 h-8 text-pink-600" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40',
        detailedTable: true
      },
      {
        id: 'pig-2',
        title: 'Special Pig Feeding Guidelines',
        level: 'Essential',
        summary: 'Category-specific feeding instructions for different pig types and life stages.',
        content: 'Different categories of pigs have varying nutritional requirements. Adjust feeding frequency, quantity, and method based on the pig\'s age, reproductive status, and purpose.',
        tips: [
          'Piglets: Feed freely (ad libitum) from farrowing to 3 months of age',
          'Growing stock: Provide 2 rations daily - morning and evening',
          'Sows with piglets: Feed 9 kg per day in 3 rations, feed wet for better palatability',
          'Boars: Feed 3-7 kg per day depending on body condition and breeding activity',
          'Always provide clean, fresh water at all times - water is critical for pig health and growth',
          'Monitor body condition and adjust feed quantities accordingly'
        ],
        icon: <Target className="w-8 h-8 text-[var(--farm-brown)]" />,
        image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop&q=40'
      }
    ],
    poultry: [
      {
        id: 'poultry-1',
        title: 'Recommended Layer/Kenbro Vaccination Program (Kenchic)',
        level: 'Critical',
        summary: 'Complete vaccination schedule for layers and Kenbro chickens - follow this program to prevent major diseases.',
        content: 'Vaccination is the cornerstone of poultry disease prevention. This program is designed for layer and Kenbro chickens. Always follow proper vaccine storage and administration techniques. Keep detailed records of all vaccinations.',
        tips: [
          'Day 1 (Hatchery): Mareks + IBD-Vaxxitek via intramuscular injection',
          'Day 12-14: NCD + IB Live (Vitabron) via spray/eye drop/drinking water',
          'Day 16-18: NCD + IB Live Booster via eye drop/drinking water',
          'Week 5-8 (High risk areas): Gumboro Intermediate booster via drinking water',
          'Week 5-8: NCD Killed (Itanew/Nectiv Forte) via intramuscular injection',
          'Week 5-8: NCD + IB Live (Cevac BiL) via drinking water',
          'Week 8-10: Fowl Pox via wing stab method',
          'Week 8-10: Fowl Cholera via subcutaneous injection',
          'Week 12-14: Fowl Typhoid (Salmabic) via subcutaneous injection',
          'Week 16-18: NCD + IB Live (Cevac BiL) via drinking water/spray',
          'Week 16-18: Fowl Cholera booster via subcutaneous injection'
        ],
        icon: <Syringe className="w-8 h-8 text-orange-600" />,
        image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300&h=200&fit=crop&q=40',
        detailedTable: true
      },
      {
        id: 'poultry-2',
        title: 'Simplified Poultry Vaccination Schedule',
        level: 'Important',
        summary: 'Alternative vaccination program - essential vaccinations for small-scale poultry farmers.',
        content: 'This simplified schedule covers the most critical vaccinations for poultry health. Ideal for small to medium-scale farmers. Ensure vaccines are stored properly (2-8°C) and administered correctly.',
        tips: [
          'Day 7: Newcastle Disease vaccine in drinking water',
          'Day 14: Gumboro vaccine in drinking water',
          'Day 21: Newcastle Disease booster in drinking water',
          'Day 28: Gumboro booster in drinking water',
          'Week 8: Fowl Typhoid via injection',
          'Week 10: Fowl Pox via injection (wing stab)',
          'Week 20: Newcastle Disease final booster via injection',
          'Always use clean, chlorine-free water for water-based vaccines',
          'Do not vaccinate sick or stressed birds',
          'Monitor birds closely for 48 hours after vaccination'
        ],
        icon: <Shield className="w-8 h-8 text-[var(--farm-green)]" />,
        image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'poultry-3',
        title: 'Vaccination Best Practices',
        level: 'Essential',
        summary: 'Critical guidelines for proper vaccine handling and administration.',
        content: 'Proper vaccine handling and administration is as important as following the schedule. Poor practices can render vaccines ineffective and waste money.',
        tips: [
          'Store all vaccines at 2-8°C in a dedicated refrigerator',
          'Never freeze vaccines unless specifically indicated',
          'Use vaccines within recommended timeframe after opening',
          'Clean and sterilize all vaccination equipment before use',
          'Withdraw feed 2-3 hours before water vaccination',
          'Use correct injection sites and techniques',
          'Keep detailed records including batch numbers and dates',
          'Consult a veterinarian if adverse reactions occur'
        ],
        icon: <Heart className="w-8 h-8 text-[var(--farm-red)]" />,
        image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300&h=200&fit=crop&q=40'
      }
    ],
    seasonal: [
      {
        id: 'seasonal-1',
        title: 'Dry Season Management',
        level: 'Critical',
        summary: 'Adjust feeding strategies during dry seasons to maintain productivity.',
        content: 'During dry seasons, natural pastures decline in quality and quantity. Increase concentrate feeds, provide mineral supplements, and ensure adequate water supply. Consider drought feeding strategies.',
        tips: [
          'Increase energy-dense feeds like molasses',
          'Provide additional mineral supplements',
          'Ensure water sources are reliable',
          'Monitor body condition scores closely'
        ],
        icon: <Sun className="w-8 h-8 text-orange-500" />,
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'seasonal-2',
        title: 'Rainy Season Precautions',
        level: 'Important',
        summary: 'Prevent feed spoilage and health issues during wet weather.',
        content: 'High humidity and moisture can lead to feed spoilage, increased parasite loads, and respiratory issues. Take extra precautions to keep feeds dry and animals healthy.',
        tips: [
          'Store feeds in moisture-proof containers',
          'Improve ventilation in animal housing',
          'Monitor for increased parasite activity',
          'Provide dry bedding areas for animals'
        ],
        icon: <Cloud className="w-8 h-8 text-blue-500" />,
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'seasonal-3',
        title: 'Cold Weather Care',
        level: 'Important',
        summary: 'Adjust nutrition and housing for cold weather periods.',
        content: 'Cold weather increases energy requirements for body heat maintenance. Provide additional calories through increased feed amounts or higher energy feeds.',
        tips: [
          'Increase feed quantities by 10-15%',
          'Provide windbreaks and shelter',
          'Ensure water sources don\'t freeze',
          'Monitor for signs of cold stress'
        ],
        icon: <Snowflake className="w-8 h-8 text-blue-400" />,
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=300&h=200&fit=crop&q=40'
      }
    ],
    storage: [
      {
        id: 'storage-1',
        title: 'Proper Feed Storage Conditions',
        level: 'Critical',
        summary: 'Store feeds in cool, dry places to maintain quality and prevent spoilage.',
        content: 'Proper storage prevents nutrient loss, mold growth, and pest infestation. Store feeds in temperatures below 25°C with humidity under 70%. Use first-in-first-out rotation.',
        tips: [
          'Use sealed containers to prevent moisture entry',
          'Keep storage areas clean and pest-free',
          'Maintain proper ventilation',
          'Check stored feeds regularly for quality'
        ],
        icon: <Package className="w-8 h-8 text-[var(--farm-brown)]" />,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'storage-2',
        title: 'Preventing Contamination',
        level: 'Essential',
        summary: 'Implement hygiene practices to prevent feed contamination.',
        content: 'Contaminated feeds can cause illness and reduced productivity. Keep storage areas clean, control pests, and avoid cross-contamination between different feed types.',
        tips: [
          'Clean storage containers before refilling',
          'Use pest control measures consistently',
          'Separate different feed types appropriately',
          'Inspect feeds before feeding to animals'
        ],
        icon: <Shield className="w-8 h-8 text-[var(--farm-green)]" />,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop&q=40'
      }
    ],
    expert: [
      {
        id: 'expert-1',
        title: 'Body Condition Scoring',
        level: 'Important',
        summary: 'Regular body condition scoring helps optimize feeding programs.',
        content: 'Body condition scoring (1-5 scale) helps assess if animals are receiving appropriate nutrition. Ideal scores: Dairy cows 3-3.5, Beef cattle 2.5-3.5, Sheep/Goats 2.5-3.',
        tips: [
          'Score animals monthly for consistency',
          'Adjust feeding based on condition scores',
          'Consider production stage when scoring',
          'Train staff in proper scoring techniques'
        ],
        icon: <Target className="w-8 h-8 text-[var(--farm-green)]" />,
        image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=300&h=200&fit=crop&q=40'
      },
      {
        id: 'expert-2',
        title: 'Feed Conversion Efficiency',
        level: 'Advanced',
        summary: 'Monitor and improve feed conversion ratios for better profitability.',
        content: 'Feed conversion efficiency measures how effectively animals convert feed into products (milk, meat, eggs). Better efficiency means lower feed costs per unit of production.',
        tips: [
          'Track feed intake and production daily',
          'Calculate FCR regularly (feed consumed/product output)',
          'Identify and address efficiency problems quickly',
          'Compare performance across different groups'
        ],
        icon: <TrendingUp className="w-8 h-8 text-[var(--farm-brown)]" />,
        image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=300&h=200&fit=crop&q=40'
      }
    ]
  };

  const quickTips = [
    {
      title: 'Feed Quality Check',
      description: 'Always inspect feeds before use - reject moldy, dusty, or foul-smelling feeds',
      icon: <CheckCircle2 className="w-5 h-5 text-[var(--farm-green)]" />
    },
    {
      title: 'Clean Feeding Equipment',
      description: 'Wash feed troughs and water containers weekly to prevent disease spread',
      icon: <Shield className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Monitor Feed Intake',
      description: 'Sudden changes in appetite often indicate health or feed quality issues',
      icon: <Eye className="w-5 h-5 text-[var(--farm-red)]" />
    },
    {
      title: 'Seasonal Adjustments',
      description: 'Adjust feed amounts based on weather, production stage, and body condition',
      icon: <Calendar className="w-5 h-5 text-[var(--farm-brown)]" />
    }
  ];

  const commonMistakes = [
    {
      mistake: 'Sudden feed changes',
      consequence: 'Digestive upset, reduced intake',
      solution: 'Transition gradually over 7-10 days'
    },
    {
      mistake: 'Irregular feeding times',
      consequence: 'Stress, poor digestion, reduced production',
      solution: 'Establish and maintain consistent schedules'
    },
    {
      mistake: 'Poor water quality',
      consequence: 'Reduced feed intake, health issues',
      solution: 'Test and clean water sources regularly'
    },
    {
      mistake: 'Improper feed storage',
      consequence: 'Nutrient loss, mold growth, waste',
      solution: 'Use proper storage containers and conditions'
    }
  ];

  const currentTips = tips[selectedCategory as keyof typeof tips] || [];

  return (
    <div className="bg-gradient-to-b from-[var(--farm-warm-white)] via-[var(--farm-cream)] to-[var(--farm-green-light)] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 lg:py-16 bg-field-gradient overflow-hidden">
        <div className="absolute inset-0 bg-farm-pattern opacity-30"></div>
        <div className="absolute inset-0 bg-grain-texture"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-[var(--farm-green)] text-white hover:bg-[var(--farm-green-dark)] px-4 py-2 animate-gentle-float">
              <Lightbulb className="w-4 h-4 mr-2" />
              Expert Agricultural Guidance
            </Badge>
            <h1 className="text-3xl lg:text-4xl mb-4 text-gradient-farm animate-fade-in-up">
              Farming Tips & Best Practices
            </h1>
            <p className="text-base lg:text-lg text-[var(--farm-earth)] mb-6 max-w-3xl mx-auto leading-relaxed">
              Practical advice from our animal nutrition experts to help you achieve better livestock 
              health, improved productivity, and greater farming success.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-farm-soft hover-farm-lift">
                <BookOpen className="w-4 h-4 text-[var(--farm-green)] mr-2" />
                <span className="text-sm font-medium">Expert Tips</span>
              </div>
              <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-farm-soft hover-farm-lift">
                <Users className="w-4 h-4 text-[var(--farm-brown)] mr-2" />
                <span className="text-sm font-medium">Practical Advice</span>
              </div>
              <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-farm-soft hover-farm-lift">
                <Star className="w-4 h-4 text-[var(--farm-red)] mr-2" />
                <span className="text-sm font-medium">Proven Methods</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips Banner */}
      <section className="py-12 bg-white border-b border-[var(--farm-brown)]/20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-[var(--farm-red)] text-white hover:bg-red-700">
                <Zap className="w-4 h-4 mr-2" />
                Quick Tips
              </Badge>
              <h2 className="text-2xl lg:text-3xl text-gradient-earth">
                Essential Daily Reminders
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickTips.map((tip, index) => (
                <Card key={index} 
                      className="card-farm hover-farm-lift animate-fade-in-up" 
                      style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-3 animate-gentle-float">
                      {tip.icon}
                    </div>
                    <h3 className="font-semibold mb-2 text-[var(--farm-earth)]">{tip.title}</h3>
                    <p className="text-sm text-[var(--farm-earth)] leading-relaxed">{tip.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Selection */}
      <section className="py-16 bg-pasture">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-[var(--farm-brown)] text-white hover:bg-[var(--farm-brown-dark)]">
                Tip Categories
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-farm">
                Choose Your Area of Interest
              </h2>
              <p className="text-xl text-[var(--farm-earth)] max-w-2xl mx-auto">
                Select a category to explore detailed tips and best practices for that specific area of livestock management.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
              {categories.map((category, index) => (
                <Card 
                  key={category.id}
                  className="card-farm card-farm-featured cursor-pointer transition-all duration-300 hover-farm-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setIsDialogOpen(true);
                  }}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-14 h-14 mx-auto mb-4 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center animate-gentle-float`}>
                      <div className="text-white">
                        {category.icon}
                      </div>
                    </div>
                    <h3 className="font-bold text-base mb-2 text-[var(--farm-earth)]">{category.name}</h3>
                    <p className="text-sm text-[var(--farm-earth)] leading-relaxed mb-3 font-semibold">{category.description}</p>
                    <div className="flex items-center justify-center bg-gradient-to-r from-[var(--farm-green)] to-[var(--farm-green-dark)] text-white text-sm font-bold mt-4 py-2.5 px-4 rounded-full shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105 animate-pulse-subtle group cursor-pointer">
                      <Zap className="w-4 h-4 mr-1.5 animate-gentle-float" />
                      <span className="whitespace-nowrap">View Expert Tips</span>
                      <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tips Dialog - Pops up when category is clicked */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-[95vw] lg:max-w-[85vw] max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-[var(--farm-cream)]">
          <DialogHeader>
            <DialogTitle className="text-3xl text-gradient-farm mb-2">
              {categories.find(c => c.id === selectedCategory)?.name || 'Tips & Advice'}
            </DialogTitle>
            <DialogDescription className="text-base text-[var(--farm-earth)]">
              {currentTips.length} expert tips available in this category
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 mt-4">
            {currentTips.map((tip, index) => (
              <Card 
                key={tip.id}
                className="card-farm overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-0">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="animate-gentle-float">
                          {tip.icon}
                        </div>
                        <div>
                          <Badge className={`${
                            tip.level === 'Critical' ? 'bg-[var(--farm-red)]' :
                            tip.level === 'Essential' ? 'bg-[var(--farm-green)]' :
                            tip.level === 'Important' ? 'bg-[var(--farm-brown)]' :
                            'bg-purple-600'
                          } text-white mb-2`}>
                            {tip.level}
                          </Badge>
                          <h3 className="text-xl font-semibold text-gradient-farm">{tip.title}</h3>
                        </div>
                      </div>
                      <Button
                        onClick={() => setExpandedTip(expandedTip === tip.id ? null : tip.id)}
                        className="btn-farm-secondary ml-4"
                        size="sm"
                      >
                        {expandedTip === tip.id ? 'Less' : 'More'}
                      </Button>
                    </div>
                    
                    <p className="text-base text-[var(--farm-earth)] mb-4 leading-relaxed font-medium">
                      {tip.summary}
                    </p>
                    
                    {expandedTip === tip.id && (
                      <div className="space-y-4 animate-fade-in-up">
                        <p className="text-sm text-[var(--farm-earth)] leading-relaxed">
                          {tip.content}
                        </p>
                        
                        <div>
                          <h4 className="font-semibold mb-3 text-sm text-[var(--farm-earth)]">Key Action Points:</h4>
                          <ul className="space-y-2">
                            {tip.tips.map((actionTip, tipIndex) => (
                              <li key={tipIndex} className="flex items-start space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-[var(--farm-green)] mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-[var(--farm-earth)]">{actionTip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Common Mistakes Section */}
      <section className="py-20 bg-harvest">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-[var(--farm-red)] text-white hover:bg-red-700">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Avoid These Mistakes
              </Badge>
              <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-earth">
                Common Farming Mistakes & Solutions
              </h2>
              <p className="text-xl text-[var(--farm-earth)] max-w-3xl mx-auto">
                Learn from common mistakes to improve your livestock management and avoid costly problems.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {commonMistakes.map((item, index) => (
                <Card key={index} 
                      className="card-farm hover-farm-lift animate-fade-in-up" 
                      style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <AlertTriangle className="w-8 h-8 text-[var(--farm-red)] mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2 text-[var(--farm-earth)]">
                          {item.mistake}
                        </h3>
                        <p className="text-[var(--farm-red)] mb-3 font-medium">
                          <strong>Consequence:</strong> {item.consequence}
                        </p>
                        <p className="text-[var(--farm-green-dark)] font-medium">
                          <strong>Solution:</strong> {item.solution}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-field-gradient">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl mb-6 text-gradient-farm">
              Need Personalized Advice?
            </h2>
            <p className="text-xl text-[var(--farm-earth)] mb-8 max-w-2xl mx-auto">
              Our animal nutrition experts are ready to provide customized guidance for your specific farming needs and challenges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('outlets');
                  } else {
                    const event = new CustomEvent('navigate', { detail: { page: 'outlets' } });
                    window.dispatchEvent(event);
                  }
                }}
                className="btn-farm-primary px-8 py-4 rounded-full transition-all duration-300 hover-farm-lift group"
              >
                <Users className="w-5 h-5 mr-2" />
                Get Expert Advice at Your Nearest Outlet
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}