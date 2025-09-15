import { useState, useRef } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useAuth } from "./auth-context";
import { 
  User, 
  Settings, 
  LogOut, 
  Crown, 
  Calendar,
  Camera,
  Upload,
  Save,
  X
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function ProfileDropdown() {
  const { user, logout, updateProfile } = useAuth();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatar: user?.avatar || ""
  });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully. See you soon! 👋");
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error("Please select an image file");
      return;
    }

    setIsUploading(true);

    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create object URL for preview (in real app, this would be the uploaded URL)
      const imageUrl = URL.createObjectURL(file);
      setProfileData(prev => ({ ...prev, avatar: imageUrl }));
      
      toast.success("Avatar uploaded successfully! 📸");
    } catch (error) {
      toast.error("Failed to upload avatar. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      updateProfile({
        name: profileData.name,
        email: profileData.email,
        avatar: profileData.avatar
      });
      
      setIsProfileModalOpen(false);
      toast.success("Profile updated successfully! ✨");
    } catch (error) {
      toast.error("Failed to update profile. Please try again.");
    }
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Admin': return 'bg-destructive';
      case 'Elite': return 'bg-primary';
      case 'VIP': return 'bg-secondary';
      default: return 'bg-muted';
    }
  };

  const getRankIcon = (rank: string) => {
    switch (rank) {
      case 'Admin': 
      case 'Elite': 
      case 'VIP': 
        return <Crown className="h-3 w-3" />;
      default: 
        return <User className="h-3 w-3" />;
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent className="w-72 bg-card border-border" align="end">
          <DropdownMenuLabel className="p-4">
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {user.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="outline" className={`${getRankColor(user.rank)} text-white border-0 text-xs`}>
                    {getRankIcon(user.rank)}
                    <span className="ml-1">{user.rank}</span>
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    Joined {new Date(user.joinDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          </DropdownMenuLabel>
          
          <DropdownMenuSeparator className="bg-border/50" />
          
          <DropdownMenuItem 
            onClick={() => setIsProfileModalOpen(true)}
            className="cursor-pointer"
          >
            <Settings className="mr-3 h-4 w-4" />
            <span>Edit Profile</span>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={handleLogout}
            className="cursor-pointer text-destructive"
          >
            <LogOut className="mr-3 h-4 w-4" />
            <span>Log Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Profile Edit Modal */}
      <Dialog open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen}>
        <DialogContent className="sm:max-w-md bg-card border border-border">
          <DialogHeader className="space-y-4">
            <div className="mx-auto h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
              <User className="h-6 w-6 text-primary-foreground" />
            </div>
            <DialogTitle className="text-xl font-bold text-foreground text-center">
              Edit Profile
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">
              Update your profile information and avatar
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Avatar Section */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <Avatar className="h-20 w-20 cursor-pointer hover:opacity-80 transition-opacity" onClick={handleAvatarClick}>
                  <AvatarImage src={profileData.avatar} alt={profileData.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    {profileData.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full"
                  onClick={handleAvatarClick}
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <Camera className="h-4 w-4" />
                  )}
                </Button>
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              
              <p className="text-xs text-muted-foreground text-center">
                Click to upload a new avatar<br />
                Max size: 5MB (JPG, PNG, GIF)
              </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="profile-name" className="text-foreground">Display Name</Label>
                <Input
                  id="profile-name"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-secondary/50 focus:neon-glow-purple transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-email" className="text-foreground">Email</Label>
                <Input
                  id="profile-email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                  className="bg-input-background/50 border-border/50 glass-effect backdrop-blur-sm focus:border-secondary/50 focus:neon-glow-purple transition-all"
                />
              </div>

              {/* Account Info */}
              <div className="bg-muted/20 glass-effect rounded-xl p-4 border border-border/30">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Rank</span>
                    <Badge variant="outline" className={`${getRankColor(user.rank)} text-white border-0`}>
                      {getRankIcon(user.rank)}
                      <span className="ml-1">{user.rank}</span>
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Member Since</span>
                    <span className="text-sm text-foreground">
                      {new Date(user.joinDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                className="flex-1 glass-effect"
                onClick={() => setIsProfileModalOpen(false)}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                variant="secondary"
                className="flex-1"
                onClick={handleSaveProfile}
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}