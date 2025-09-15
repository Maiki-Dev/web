import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Gamepad2, Shield, Star, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "./auth-context";
import { toast } from "sonner@2.0.3";

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SignInModal({ isOpen, onClose }: SignInModalProps) {
  const { login, register } = useAuth();
  const [activeTab, setActiveTab] = useState("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Sign In Form
  const [signInData, setSignInData] = useState({
    email: "",
    password: ""
  });
  
  // Sign Up Form
  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInData.email || !signInData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      await login(signInData.email, signInData.password);
      toast.success("Welcome back! 🎮");
      onClose();
      // Reset form
      setSignInData({ email: "", password: "" });
    } catch (error) {
      toast.error("Invalid credentials. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpData.name || !signUpData.email || !signUpData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    if (signUpData.password !== signUpData.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    if (signUpData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      await register(signUpData.name, signUpData.email, signUpData.password);
      toast.success("Account created successfully! Welcome to FiveM Elite! 🎉");
      onClose();
      // Reset form
      setSignUpData({ name: "", email: "", password: "", confirmPassword: "" });
    } catch (error) {
      toast.error("Failed to create account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    toast.info(`${provider} login will be available soon!`);
  };

  const handleClose = () => {
    onClose();
    // Reset forms
    setSignInData({ email: "", password: "" });
    setSignUpData({ name: "", email: "", password: "", confirmPassword: "" });
    setActiveTab("signin");
    setShowPassword(false);
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur-md border border-border/50 glass-effect shadow-3d-lg">
        <DialogHeader className="space-y-4">
          <div className="mx-auto h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center shadow-3d neon-glow">
            <Gamepad2 className="h-8 w-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold gradient-primary bg-clip-text text-transparent text-center">
            Welcome to FiveM Elite
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Join the ultimate gaming community
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted/30 backdrop-blur-sm">
            <TabsTrigger value="signin" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
              Sign In
            </TabsTrigger>
            <TabsTrigger value="signup" className="data-[state=active]:gradient-accent data-[state=active]:text-black">
              Sign Up
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="space-y-6">
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-primary z-10" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={signInData.email}
                    onChange={(e) => setSignInData(prev => ({ ...prev, email: e.target.value }))}
                    className="pl-10 bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-primary/50 focus:neon-glow transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-primary z-10" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={signInData.password}
                    onChange={(e) => setSignInData(prev => ({ ...prev, password: e.target.value }))}
                    className="pl-10 pr-10 bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-primary/50 focus:neon-glow transition-all"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1 h-8 w-8 hover:bg-primary/10"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-primary" />
                    ) : (
                      <Eye className="h-4 w-4 text-primary" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
                size="lg"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Signing In...</span>
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="bg-border/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => handleSocialLogin("Discord")}
                className="flex items-center space-x-2 glass-effect"
                size="lg"
              >
                <div className="w-4 h-4 bg-[#5865F2] rounded"></div>
                <span>Discord</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSocialLogin("Steam")}
                className="flex items-center space-x-2 glass-effect"
                size="lg"
              >
                <div className="w-4 h-4 bg-[#1b2838] rounded"></div>
                <span>Steam</span>
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="signup" className="space-y-6">
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-name" className="text-foreground">Display Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-accent z-10" />
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Choose your display name"
                    value={signUpData.name}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, name: e.target.value }))}
                    className="pl-10 bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-accent/50 focus:neon-glow-green transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email" className="text-foreground">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-accent z-10" />
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="Enter your email"
                    value={signUpData.email}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, email: e.target.value }))}
                    className="pl-10 bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-accent/50 focus:neon-glow-green transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-foreground">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-accent z-10" />
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="Create a secure password"
                    value={signUpData.password}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, password: e.target.value }))}
                    className="pl-10 bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-accent/50 focus:neon-glow-green transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password" className="text-foreground">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-accent z-10" />
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm your password"
                    value={signUpData.confirmPassword}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    className="pl-10 bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-accent/50 focus:neon-glow-green transition-all"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="accent"
                className="w-full"
                disabled={isLoading}
                size="lg"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="bg-border/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or sign up with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => handleSocialLogin("Discord")}
                className="flex items-center space-x-2 glass-effect"
                size="lg"
              >
                <div className="w-4 h-4 bg-[#5865F2] rounded"></div>
                <span>Discord</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSocialLogin("Steam")}
                className="flex items-center space-x-2 glass-effect"
                size="lg"
              >
                <div className="w-4 h-4 bg-[#1b2838] rounded"></div>
                <span>Steam</span>
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <div className="bg-muted/20 glass-effect rounded-xl p-4 border border-border/30">
          <div className="flex items-start space-x-3">
            <Shield className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Secure & Protected</p>
              <p className="text-xs text-muted-foreground">
                Your data is encrypted and protected with industry-standard security measures.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
            ))}
            <span className="text-sm text-muted-foreground ml-2">Trusted by 50K+ gamers</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}