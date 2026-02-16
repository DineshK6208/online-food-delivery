import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Clock, MapPin, ArrowLeft, Plus, Minus } from "lucide-react";
import { catalogApi } from "@/lib/api";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";
import { MenuItem, Restaurant } from "@/types/food";

const RestaurantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { items: cartItems, addItem, updateQuantity } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>("");

  useEffect(() => {
    if (!id) return;
    Promise.all([
      catalogApi.getRestaurant(id),
      catalogApi.getMenu(id),
    ]).then(([rRes, mRes]) => {
      setRestaurant(rRes.data);
      setItems(mRes.data);
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground">Restaurant not found</p>
        <Link to="/restaurants" className="text-primary hover:underline mt-2 inline-block">← Back to restaurants</Link>
      </div>
    );
  }

  const categories = [...new Set(items.map(i => i.category))];
  const filteredItems = activeCategory ? items.filter(i => i.category === activeCategory) : items;

  const getCartQuantity = (itemId: string) => {
    const cartItem = cartItems.find(ci => ci.id === itemId);
    return cartItem?.quantity || 0;
  };

  const handleAdd = (item: MenuItem) => {
    addItem(item, restaurant.id, restaurant.name);
  };

  return (
    <div className="pb-20 md:pb-8">
      {/* Header */}
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
        <Link to="/restaurants" className="absolute top-4 left-4 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </Link>
      </div>

      <div className="container -mt-16 relative z-10">
        <div className="bg-card rounded-xl shadow-elevated p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-heading font-bold text-2xl text-foreground">{restaurant.name}</h1>
              <p className="text-muted-foreground text-sm mt-0.5">{restaurant.cuisine.join(", ")}</p>
            </div>
            <div className="flex items-center gap-1 bg-success text-success-foreground px-3 py-1 rounded-lg">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-bold">{restaurant.rating}</span>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {restaurant.deliveryTime}</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {restaurant.distance}</span>
            <span>₹{restaurant.priceForTwo} for two</span>
          </div>
          {restaurant.offers.length > 0 && (
            <div className="mt-3 flex gap-2 flex-wrap">
              {restaurant.offers.map((offer, i) => (
                <Badge key={i} variant="secondary" className="bg-primary/10 text-primary border-0 font-medium">
                  {offer}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Category tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveCategory("")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${!activeCategory ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"
              }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <div className="mt-4 space-y-3">
          {filteredItems.map((item, i) => {
            const qty = getCartQuantity(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-card rounded-xl shadow-card p-4 flex gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {item.isVeg ? (
                      <span className="w-4 h-4 border-2 border-success rounded-sm flex items-center justify-center">
                        <span className="w-2 h-2 bg-success rounded-full" />
                      </span>
                    ) : (
                      <span className="w-4 h-4 border-2 border-destructive rounded-sm flex items-center justify-center">
                        <span className="w-2 h-2 bg-destructive rounded-full" />
                      </span>
                    )}
                    {item.isPopular && <Badge className="bg-accent/10 text-accent border-0 text-[10px]">★ Bestseller</Badge>}
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mt-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{item.description}</p>
                  <p className="font-semibold text-foreground mt-2">₹{item.price}</p>
                </div>
                <div className="relative shrink-0">
                  <img src={item.image} alt={item.name} className="w-28 h-24 rounded-lg object-cover" loading="lazy" />
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                    {qty === 0 ? (
                      <button
                        onClick={() => handleAdd(item)}
                        className="bg-card border-2 border-primary text-primary font-bold text-sm px-5 py-1 rounded-lg shadow-card hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        ADD
                      </button>
                    ) : (
                      <div className="flex items-center bg-primary rounded-lg shadow-card overflow-hidden">
                        <button onClick={() => updateQuantity(item.id, qty - 1)} className="px-2 py-1 text-primary-foreground hover:bg-primary/80">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-2 text-sm font-bold text-primary-foreground">{qty}</span>
                        <button onClick={() => updateQuantity(item.id, qty + 1)} className="px-2 py-1 text-primary-foreground hover:bg-primary/80">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;
