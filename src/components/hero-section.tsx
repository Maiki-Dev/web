import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroSectionProps {
  onNavigate?: (section: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const handleShopNow = () => {
    const featuredSection = document.getElementById('featured-products');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
    onNavigate?.('shop');
  };

  const handleDocumentation = () => {
    // Open documentation in new tab
    window.open('https://docs.virtualcore.dev', '_blank');
  };

  return (
    <section className="relative min-h-[600px] overflow-hidden bg-background">
      <div className="container mx-auto container-padding py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Premium Scripts, Assets & Services
                <span className="block text-primary">for Gaming Servers</span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Virtual Core is the #1 marketplace for premium <span className="text-primary font-medium">gaming scripts</span> and roleplay systems. 
                Compatible with <span className="text-primary font-medium">modern frameworks</span>, we provide jobs, housing, police tools, phones, 
                crafting systems, and more to power immersive RP servers. With instant delivery, frequent 
                updates, and trusted support, over 30,000 customers rely on Virtual Core to elevate their 
                gaming experience.
              </p>
            </div>

            <div className="flex gap-4 flex-wrap">
              <Button 
                size="lg" 
                onClick={handleShopNow}
                className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-3 text-base"
              >
                🛒 Shop Now
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={handleDocumentation}
                className="border-border hover:bg-muted px-8 py-3 text-base"
              >
                📖 Documentation
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">CUSTOMERS</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">145K</div>
                <div className="text-sm text-muted-foreground">SALES</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1630397512069-0377e0044f46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMG1vZGVsJTIwZ2FtaW5nJTIwY2hhcmFjdGVyJTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NTc5MTk4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="3D Gaming Model"
                className="w-full max-w-md mx-auto"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}