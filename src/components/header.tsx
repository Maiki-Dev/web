import { useState } from "react";
import { Search, ShoppingCart, User, Menu, MonitorPlay } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { SignInModal } from "./sign-in-modal";
import { ProfileDropdown } from "./profile-dropdown";
import { useAuth } from "./auth-context";

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export function Header({ cartItemCount, onCartClick, activeSection, onNavigate }: HeaderProps) {
  const { isAuthenticated } = useAuth();
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'scripts', label: 'Scripts' },
    { id: 'categories', label: 'Categories' },
    { id: 'dlc', label: 'DLC and Extras' },
    { id: 'careers', label: 'Careers' },
    { id: 'university', label: 'University' },
    { id: 'docs', label: 'Documentation' },
    { id: 'support', label: 'Support' },
    { id: 'blog', label: 'Blog' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="container mx-auto container-padding">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="md:hidden text-foreground">
                <Menu className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <MonitorPlay className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-foreground">Virtual Core</span>
              </div>
            </div>

            {/* Navigation - Hidden on mobile */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id 
                      ? 'text-primary bg-primary/10' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                </Button>
              ))}
            </nav>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search scripts, assets..."
                  className="pl-10 bg-input-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors rounded-lg"
                />
              </div>
            </div>

            {/* Right side - Cart and User */}
            <div className="flex items-center space-x-3">
              {isAuthenticated ? (
                <ProfileDropdown />
              ) : (
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-border hover:bg-muted transition-colors"
                  onClick={() => setIsSignInModalOpen(true)}
                >
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              )}
              
              <Button 
                className="bg-primary hover:bg-primary-dark text-primary-foreground relative px-4 py-2 rounded-lg" 
                onClick={onCartClick}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Basket
                {cartItemCount > 0 && (
                  <Badge 
                    className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent text-accent-foreground rounded-full"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <SignInModal 
        isOpen={isSignInModalOpen} 
        onClose={() => setIsSignInModalOpen(false)} 
      />
    </>
  );
}