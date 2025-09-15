import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { 
  CreditCard, 
  Gamepad2, 
  Lock, 
  User, 
  Mail, 
  MapPin, 
  Phone,
  Calendar,
  Shield,
  CheckCircle,
  Clock,
  ArrowLeft,
  ArrowRight,
  AlertTriangle
} from "lucide-react";
import { CartItem } from "./cart-context";
import { useAuth } from "./auth-context";
import { useCart } from "./cart-context";
import { apiCall } from "../utils/supabase/client";
import { toast } from "sonner@2.0.3";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderComplete: () => void;
  onSignInRequired: () => void;
}

type CheckoutStep = "account" | "shipping" | "payment" | "review" | "confirmation";

interface CustomerInfo {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface PaymentInfo {
  method: "card" | "paypal" | "crypto" | "steam";
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  nameOnCard: string;
}

export function CheckoutModal({ isOpen, onClose, cartItems, onOrderComplete, onSignInRequired }: CheckoutModalProps) {
  const { isAuthenticated, user } = useAuth();
  const { clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("account");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    email: user?.email || "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US"
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    method: "card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: ""
  });

  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [saveInfo, setSaveInfo] = useState(false);

  // Calculate totals from EUR prices
  const subtotal = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[€$]/, '').replace(' EUR', '').replace(' USD', ''));
    return sum + (price * item.quantity);
  }, 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const steps = [
    { id: "account", title: "Account", icon: User },
    { id: "shipping", title: "Shipping", icon: MapPin },
    { id: "payment", title: "Payment", icon: CreditCard },
    { id: "review", title: "Review", icon: CheckCircle },
    { id: "confirmation", title: "Complete", icon: Shield }
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  const updateCustomerInfo = (field: keyof CustomerInfo, value: string) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }));
  };

  const updatePaymentInfo = (field: keyof PaymentInfo, value: string) => {
    setPaymentInfo(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (step: CheckoutStep): boolean => {
    switch (step) {
      case "account":
        return !!customerInfo.email && !!customerInfo.firstName && !!customerInfo.lastName;
      case "shipping":
        return !!customerInfo.address && !!customerInfo.city && !!customerInfo.state && !!customerInfo.zipCode;
      case "payment":
        if (paymentInfo.method === "card") {
          return !!paymentInfo.cardNumber && !!paymentInfo.expiryDate && !!paymentInfo.cvv && !!paymentInfo.nameOnCard;
        }
        return true;
      case "review":
        return agreeToTerms;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateStep(currentStep)) {
      toast.error("Please fill in all required fields");
      return;
    }

    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id as CheckoutStep);
    }
  };

  const prevStep = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id as CheckoutStep);
    }
  };

  const processOrder = async () => {
    setIsProcessing(true);
    
    try {
      const { order } = await apiCall('/orders', {
        method: 'POST',
        body: JSON.stringify({
          paymentMethod: paymentInfo.method,
          billingInfo: customerInfo,
        }),
      });
      
      setOrderNumber(order.id);
      setCurrentStep("confirmation");
      clearCart();
      toast.success("Order placed successfully! 🎮");
    } catch (error) {
      console.error('Order creation failed:', error);
      toast.error('Failed to process order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    if (currentStep === "confirmation") {
      onOrderComplete();
    }
    onClose();
    // Reset form
    setCurrentStep("account");
    setCustomerInfo({
      email: "", firstName: "", lastName: "", phone: "", address: "", 
      city: "", state: "", zipCode: "", country: "US"
    });
    setPaymentInfo({
      method: "card", cardNumber: "", expiryDate: "", cvv: "", nameOnCard: ""
    });
    setAgreeToTerms(false);
    setSaveInfo(false);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "account":
        return (
          <div className="space-y-4">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Account Information</h3>
              <p className="text-sm text-muted-foreground">Enter your contact details</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={customerInfo.email}
                  onChange={(e) => updateCustomerInfo("email", e.target.value)}
                  className="bg-input-background border-border"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={customerInfo.firstName}
                    onChange={(e) => updateCustomerInfo("firstName", e.target.value)}
                    className="bg-input-background border-border"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={customerInfo.lastName}
                    onChange={(e) => updateCustomerInfo("lastName", e.target.value)}
                    className="bg-input-background border-border"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={customerInfo.phone}
                  onChange={(e) => updateCustomerInfo("phone", e.target.value)}
                  className="bg-input-background border-border"
                />
              </div>
            </div>
          </div>
        );

      case "shipping":
        return (
          <div className="space-y-4">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Shipping Address</h3>
              <p className="text-sm text-muted-foreground">Where should we send your digital receipts?</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="address">Street Address *</Label>
                <Input
                  id="address"
                  placeholder="123 Main Street"
                  value={customerInfo.address}
                  onChange={(e) => updateCustomerInfo("address", e.target.value)}
                  className="bg-input-background border-border"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    placeholder="New York"
                    value={customerInfo.city}
                    onChange={(e) => updateCustomerInfo("city", e.target.value)}
                    className="bg-input-background border-border"
                  />
                </div>
                <div>
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    placeholder="NY"
                    value={customerInfo.state}
                    onChange={(e) => updateCustomerInfo("state", e.target.value)}
                    className="bg-input-background border-border"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="zipCode">ZIP Code *</Label>
                  <Input
                    id="zipCode"
                    placeholder="10001"
                    value={customerInfo.zipCode}
                    onChange={(e) => updateCustomerInfo("zipCode", e.target.value)}
                    className="bg-input-background border-border"
                  />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Select value={customerInfo.country} onValueChange={(value) => updateCustomerInfo("country", value)}>
                    <SelectTrigger className="bg-input-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="US">United States</SelectItem>
                      <SelectItem value="CA">Canada</SelectItem>
                      <SelectItem value="UK">United Kingdom</SelectItem>
                      <SelectItem value="AU">Australia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        );

      case "payment":
        return (
          <div className="space-y-4">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Payment Method</h3>
              <p className="text-sm text-muted-foreground">Choose your preferred payment option</p>
            </div>
            
            <RadioGroup 
              value={paymentInfo.method} 
              onValueChange={(value) => updatePaymentInfo("method", value)}
              className="space-y-3"
            >
              <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center space-x-2 cursor-pointer">
                  <CreditCard className="h-4 w-4" />
                  <span>Credit/Debit Card</span>
                </Label>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                <RadioGroupItem value="paypal" id="paypal" />
                <Label htmlFor="paypal" className="flex items-center space-x-2 cursor-pointer">
                  <div className="h-4 w-4 bg-[#0070ba] rounded"></div>
                  <span>PayPal</span>
                </Label>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                <RadioGroupItem value="crypto" id="crypto" />
                <Label htmlFor="crypto" className="flex items-center space-x-2 cursor-pointer">
                  <div className="h-4 w-4 bg-[#f7931a] rounded"></div>
                  <span>Cryptocurrency</span>
                </Label>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                <RadioGroupItem value="steam" id="steam" />
                <Label htmlFor="steam" className="flex items-center space-x-2 cursor-pointer">
                  <Gamepad2 className="h-4 w-4" />
                  <span>Steam Wallet</span>
                </Label>
              </div>
            </RadioGroup>
            
            {paymentInfo.method === "card" && (
              <div className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="cardNumber">Card Number *</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => updatePaymentInfo("cardNumber", e.target.value)}
                    className="bg-input-background border-border"
                  />
                </div>
                
                <div>
                  <Label htmlFor="nameOnCard">Name on Card *</Label>
                  <Input
                    id="nameOnCard"
                    placeholder="John Doe"
                    value={paymentInfo.nameOnCard}
                    onChange={(e) => updatePaymentInfo("nameOnCard", e.target.value)}
                    className="bg-input-background border-border"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate">Expiry Date *</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      value={paymentInfo.expiryDate}
                      onChange={(e) => updatePaymentInfo("expiryDate", e.target.value)}
                      className="bg-input-background border-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV *</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={paymentInfo.cvv}
                      onChange={(e) => updatePaymentInfo("cvv", e.target.value)}
                      className="bg-input-background border-border"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case "review":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Order Review</h3>
              <p className="text-sm text-muted-foreground">Please review your order before placing it</p>
            </div>
            
            {/* Order Summary */}
            <div className="bg-card/50 rounded-lg p-4 space-y-4">
              <h4 className="font-semibold text-foreground">Order Summary</h4>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded object-cover" />
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-foreground">
                      €{(parseFloat(item.price.replace(/[€$]/, '').replace(' EUR', '').replace(' USD', '')) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-foreground">€{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">€{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            {/* Customer Info */}
            <div className="bg-card/50 rounded-lg p-4 space-y-3">
              <h4 className="font-semibold text-foreground">Customer Information</h4>
              <div className="text-sm space-y-1">
                <p className="text-foreground">{customerInfo.firstName} {customerInfo.lastName}</p>
                <p className="text-muted-foreground">{customerInfo.email}</p>
                <p className="text-muted-foreground">{customerInfo.address}</p>
                <p className="text-muted-foreground">{customerInfo.city}, {customerInfo.state} {customerInfo.zipCode}</p>
              </div>
            </div>
            
            {/* Terms Agreement */}
            <div className="flex items-start space-x-3">
              <Checkbox
                id="terms"
                checked={agreeToTerms}
                onCheckedChange={setAgreeToTerms}
                className="mt-1"
              />
              <Label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                I agree to the{" "}
                <span className="text-primary underline">Terms of Service</span> and{" "}
                <span className="text-primary underline">Privacy Policy</span>. I understand that all FiveM purchases are digital and non-refundable.
              </Label>
            </div>
          </div>
        );

      case "confirmation":
        return (
          <div className="text-center space-y-6">
            <div className="mx-auto h-16 w-16 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">Order Confirmed! 🎮</h3>
              <p className="text-muted-foreground">
                Your FiveM Elite purchase has been processed successfully
              </p>
            </div>
            
            <div className="bg-card/50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Order Number</span>
                <Badge variant="outline" className="border-primary text-primary">
                  {orderNumber}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total Paid</span>
                <span className="font-semibold text-foreground">€{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Estimated Delivery</span>
                <span className="text-foreground">Instant</span>
              </div>
            </div>
            
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-left">
                  <p className="font-medium text-foreground">What's Next?</p>
                  <p className="text-sm text-muted-foreground">
                    Your digital items will be automatically added to your FiveM account within 5 minutes. 
                    Check your in-game inventory or email for confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  // If user is not authenticated, show sign-in required modal
  if (!isAuthenticated) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur-md border border-border/50 glass-effect shadow-3d-lg">
          <DialogHeader className="space-y-4">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-yellow-500/20 flex items-center justify-center shadow-3d">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
            <DialogTitle className="text-2xl font-bold text-center text-foreground">
              Sign In Required
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">
              You need to sign in to your account before making a purchase
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 space-y-4">
            <div className="bg-muted/20 glass-effect rounded-xl p-4 border border-border/30">
              <div className="flex items-start space-x-3">
                <Shield className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Why do I need to sign in?</p>
                  <ul className="text-xs text-muted-foreground mt-1 space-y-1">
                    <li>• Secure your purchase and order history</li>
                    <li>• Instant delivery to your FiveM account</li>
                    <li>• Access to exclusive member benefits</li>
                    <li>• 24/7 customer support</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                className="flex-1 glass-effect"
                onClick={onClose}
              >
                Continue Shopping
              </Button>
              <Button 
                className="flex-1"
                onClick={() => {
                  onClose();
                  onSignInRequired();
                }}
              >
                Sign In
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl bg-card/95 backdrop-blur-md border border-border/50 glass-effect shadow-3d-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-4">
          <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <Gamepad2 className="h-6 w-6 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-center">
            FiveM Elite Checkout
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Complete your purchase in a few simple steps
          </DialogDescription>
          
          {/* Step Indicator */}
          <div className="flex items-center justify-between max-w-md mx-auto">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${
                      isCompleted
                        ? "bg-primary text-white"
                        : isCurrent
                        ? "bg-primary/20 text-primary border-2 border-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <StepIcon className="h-4 w-4" />
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-12 h-0.5 ml-2 transition-colors ${
                        isCompleted ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </DialogHeader>

        <div className="mt-6">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        {currentStep !== "confirmation" && (
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStepIndex === 0}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>

            {currentStep === "review" ? (
              <Button
                onClick={processOrder}
                disabled={!validateStep(currentStep) || isProcessing}
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white flex items-center space-x-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    <span>Place Order</span>
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={nextStep}
                disabled={!validateStep(currentStep)}
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white flex items-center space-x-2"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        )}

        {currentStep === "confirmation" && (
          <Button
            onClick={handleClose}
            className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white mt-8"
          >
            Continue Shopping
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}