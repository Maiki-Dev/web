import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingCart, Info } from "lucide-react";
import { useCart } from "./cart-context";

interface Script {
  id: string;
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  tag: string;
  tagColor: string;
  description: string;
}

const featuredScripts: Script[] = [
  {
    id: "1",
    name: "Advanced Inventory",
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "€3.74 EUR",
    originalPrice: "€4.99 EUR",
    tag: "Advanced Inventory",
    tagColor: "bg-primary",
    description: "Complete inventory management system"
  },
  {
    id: "2", 
    name: "Housing Creator",
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "€8.49 EUR",
    originalPrice: "€9.99 EUR", 
    tag: "Housing Creator",
    tagColor: "bg-destructive",
    description: "Dynamic housing and property system"
  },
  {
    id: "3",
    name: "Vehicle Creator", 
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "€9.99 EUR",
    tag: "Vehicleshop Creator",
    tagColor: "bg-primary",
    description: "Advanced vehicle management system"
  },
  {
    id: "4",
    name: "Admin Menu",
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "€2.49 EUR",
    tag: "Admin Menu",
    tagColor: "bg-muted",
    description: "Complete admin control panel"
  }
];

export function FeaturedScripts() {
  const { addToCart } = useCart();
  
  const handleAddToCart = (script: Script) => {
    addToCart({
      id: script.id,
      name: script.name,
      price: script.price,
      image: script.image,
    });
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto container-padding">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Featured Scripts</h2>
          <p className="text-muted-foreground max-w-4xl mx-auto text-lg leading-relaxed">
            We handpick the most powerful and innovative scripts from our entire catalog to bring you the best of Virtual Core. These featured resources 
            are not just functional — they redefine what's possible in gaming. From advanced systems that enhance immersion, to quality-of-life upgrades 
            that simplify server management, each script showcased here is trusted by thousands and built to elevate your community. Whether you're 
            running a serious RP server or a custom economy, these are the tools used by the most successful servers around the world. Experience the 
            difference that premium development makes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredScripts.map((script) => (
            <Card key={script.id} className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 card-hover">
              <div className="relative">
                <ImageWithFallback
                  src={script.image}
                  alt={script.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge className={`${script.tagColor} text-white border-0 text-xs px-2 py-1`}>
                    {script.tag}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-background/90 hover:bg-background"
                >
                  <Info className="h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2">{script.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{script.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">{script.price}</span>
                    {script.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">{script.originalPrice}</span>
                    )}
                  </div>
                </div>
                <Button 
                  onClick={() => handleAddToCart(script)}
                  className="w-full bg-primary hover:bg-primary-dark text-primary-foreground" 
                  size="sm"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredScripts.map((script) => (
            <Card key={`${script.id}-2`} className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 card-hover">
              <div className="relative">
                <ImageWithFallback
                  src={script.image}
                  alt={script.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge className={`${script.tagColor} text-white border-0 text-xs px-2 py-1`}>
                    {script.tag}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2">{script.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{script.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">{script.price}</span>
                    {script.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">{script.originalPrice}</span>
                    )}
                  </div>
                </div>
                <Button 
                  onClick={() => handleAddToCart(script)}
                  className="w-full bg-primary hover:bg-primary-dark text-primary-foreground" 
                  size="sm"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}