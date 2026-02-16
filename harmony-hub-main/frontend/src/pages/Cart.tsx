import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, subtotal } = useCart();

  const deliveryFee = items.length > 0 ? 30 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center pb-24">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="font-heading font-bold text-xl text-foreground">Your cart is empty</h2>
        <p className="text-muted-foreground mt-2">Add items from a restaurant to get started</p>
        <Link to="/restaurants">
          <Button className="mt-6">Browse Restaurants</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-6 pb-24 md:pb-8 max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/restaurants" className="p-2 rounded-full hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </Link>
        <h1 className="font-heading font-bold text-2xl text-foreground">Your Cart</h1>
      </div>

      <div className="space-y-3">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl shadow-card p-4 flex items-center gap-4"
          >
            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-semibold text-foreground text-sm truncate">{item.name}</h3>
              <p className="text-xs text-muted-foreground">{item.restaurantName}</p>
              <p className="font-semibold text-foreground mt-1">₹{item.price * item.quantity}</p>
            </div>
            <div className="flex items-center gap-1">
              <div className="flex items-center bg-muted rounded-lg">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 hover:text-primary transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-2 text-sm font-bold text-foreground">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 hover:text-primary transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button onClick={() => removeItem(item.id)} className="p-1.5 text-muted-foreground hover:text-destructive transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bill */}
      <div className="mt-6 bg-card rounded-xl shadow-card p-5">
        <h3 className="font-heading font-bold text-foreground mb-3">Bill Details</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Item Total</span><span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Delivery Fee</span><span>₹{deliveryFee}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Taxes</span><span>₹{tax}</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between font-heading font-bold text-foreground text-base">
            <span>Total</span><span>₹{total}</span>
          </div>
        </div>
      </div>

      <Link to="/checkout">
        <Button className="w-full mt-4 h-12 text-base font-semibold">
          Proceed to Checkout — ₹{total}
        </Button>
      </Link>
    </div>
  );
};

export default Cart;
