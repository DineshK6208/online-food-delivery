import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Search, MapPin, User, Home, UtensilsCrossed, KeyRound, LogIn } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";

const Navbar = () => {
  const { totalItems } = useCart();
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  const navItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/restaurants", icon: UtensilsCrossed, label: "Restaurants" },
    { to: "/search", icon: Search, label: "Search" },
    { to: "/api-keys", icon: KeyRound, label: "API Keys" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-xl text-foreground">QuickBite</span>
        </Link>

        <div className="hidden md:flex items-center gap-1 bg-muted rounded-full px-2 py-1">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">HSR Layout, Bengaluru</span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${location.pathname === to
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-muted transition-colors">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-primary text-primary-foreground border-2 border-card">
                {totalItems}
              </Badge>
            )}
          </Link>
          {isAuthenticated ? (
            <Link to="/profile" className="p-2 rounded-full hover:bg-muted transition-colors" title={user?.name}>
              <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </Link>
          ) : (
            <Link to="/login" className="p-2 rounded-full hover:bg-muted transition-colors">
              <LogIn className="w-5 h-5 text-foreground" />
            </Link>
          )}
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.slice(0, 3).map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${location.pathname === to ? "text-primary" : "text-muted-foreground"
                }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          ))}
          <Link
            to="/cart"
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg relative transition-colors ${location.pathname === "/cart" ? "text-primary" : "text-muted-foreground"
              }`}
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <Badge className="absolute -top-1 right-0 w-4 h-4 flex items-center justify-center p-0 text-[9px] bg-primary text-primary-foreground">
                {totalItems}
              </Badge>
            )}
            <span className="text-[10px] font-medium">Cart</span>
          </Link>
          <Link
            to={isAuthenticated ? "/profile" : "/login"}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${["/profile", "/login"].includes(location.pathname) ? "text-primary" : "text-muted-foreground"
              }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-medium">{isAuthenticated ? "Profile" : "Login"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
