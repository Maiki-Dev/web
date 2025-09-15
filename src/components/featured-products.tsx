import { ProductCard, Product } from "./product-card";
import { Button } from "./ui/button";

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void;
}

const featuredProducts: Product[] = [
  {
    id: "1",
    name: "Advanced Police MDT System",
    price: 24.99,
    originalPrice: 34.99,
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviewCount: 143,
    category: "Police Scripts",
    isOnSale: true,
  },
  {
    id: "2",
    name: "Dynamic Housing System",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviewCount: 89,
    category: "Housing Scripts",
  },
  {
    id: "3",
    name: "Complete Job Framework",
    price: 29.99,
    originalPrice: 49.99,
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    reviewCount: 256,
    category: "Job Scripts",
    isOnSale: true,
  },
  {
    id: "4",
    name: "Advanced Inventory Pro",
    price: 19.99,
    originalPrice: 29.99,
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviewCount: 178,
    category: "Inventory Scripts",
    isOnSale: true,
  },
  {
    id: "5",
    name: "Vehicle Shop Creator",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviewCount: 92,
    category: "Vehicle Scripts",
  },
  {
    id: "6",
    name: "Banking System Pro",
    price: 44.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpbnRlcmZhY2UlMjB1aSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc5MTk0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    reviewCount: 64,
    category: "Economy Scripts",
    isOnSale: true,
  },
];

export function FeaturedProducts({ onAddToCart }: FeaturedProductsProps) {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto container-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Popular Scripts</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our most trusted and widely-used scripts, chosen by successful gaming communities
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-3"
          >
            View All Scripts
          </Button>
        </div>
      </div>
    </section>
  );
}