import { Car, Home, Crown, Coins, Zap, Shield } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { toast } from "sonner@2.0.3";

interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  productCount: number;
  description: string;
}

interface CategoriesSectionProps {
  onNavigate: (section: string) => void;
}

const categories: Category[] = [
  { 
    id: "scripts", 
    name: "Scripts", 
    icon: Car, 
    productCount: 156, 
    description: "Game scripts and modifications"
  },
  { 
    id: "frameworks", 
    name: "Frameworks", 
    icon: Home, 
    productCount: 12, 
    description: "Core framework systems"
  },
  { 
    id: "jobs", 
    name: "Jobs", 
    icon: Crown, 
    productCount: 45, 
    description: "Career and job systems"
  },
  { 
    id: "housing", 
    name: "Housing", 
    icon: Coins, 
    productCount: 23, 
    description: "Property and housing scripts"
  },
  { 
    id: "vehicles", 
    name: "Vehicles", 
    icon: Zap, 
    productCount: 78, 
    description: "Vehicle systems and tools"
  },
  { 
    id: "utilities", 
    name: "Utilities", 
    icon: Shield, 
    productCount: 34, 
    description: "Server utilities and tools"
  },
];

export function CategoriesSection({ onNavigate }: CategoriesSectionProps) {
  const handleCategoryClick = (category: Category) => {
    onNavigate(category.id);
    toast.success(`Viewing ${category.name}`);
  };

  return (
    <section className="py-16 bg-background-secondary">
      <div className="container mx-auto container-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Browse Categories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our extensive collection of scripts, frameworks, and tools for your gaming server
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const IconComponent = category.icon;
            
            return (
              <Card 
                key={category.id}
                className="group cursor-pointer transition-all duration-200 border border-border bg-card hover:border-primary/50 card-hover"
                onClick={() => handleCategoryClick(category)}
              >
                <CardContent className="p-4 text-center">
                  <div className="mb-3 flex justify-center">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1 text-foreground text-sm">{category.name}</h3>
                  <p className="text-xs text-primary font-medium mb-1">
                    {category.productCount} items
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}