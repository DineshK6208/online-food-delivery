import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, CreditCard, Banknote, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/contexts/OrderContext";
import { Address } from "@/types/food";

type PaymentMethod = "cod" | "card" | "upi";

const paymentOptions: { value: PaymentMethod; label: string; icon: React.ReactNode; desc: string }[] = [
    { value: "cod", label: "Cash on Delivery", icon: <Banknote className="w-5 h-5" />, desc: "Pay when your order arrives" },
    { value: "card", label: "Credit / Debit Card", icon: <CreditCard className="w-5 h-5" />, desc: "Secure card payment" },
    { value: "upi", label: "UPI", icon: <Smartphone className="w-5 h-5" />, desc: "Google Pay, PhonePe, etc." },
];

const Checkout = () => {
    const navigate = useNavigate();
    const { items, subtotal, clearCart } = useCart();
    const { user, isAuthenticated } = useAuth();
    const { placeOrder } = useOrders();

    const [address, setAddress] = useState<Address>({
        fullName: user?.name || "",
        phone: user?.phone || "",
        line1: "",
        line2: "",
        city: "Bengaluru",
        pincode: "",
    });
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
    const [loading, setLoading] = useState(false);

    const deliveryFee = items.length > 0 ? 30 : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + deliveryFee + tax;

    if (items.length === 0) {
        return (
            <div className="container py-20 text-center pb-24">
                <h2 className="font-heading font-bold text-xl text-foreground">Your cart is empty</h2>
                <p className="text-muted-foreground mt-2">Add items from a restaurant before checking out</p>
                <Link to="/restaurants">
                    <Button className="mt-6">Browse Restaurants</Button>
                </Link>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="container py-20 text-center pb-24">
                <h2 className="font-heading font-bold text-xl text-foreground">Please sign in to checkout</h2>
                <p className="text-muted-foreground mt-2">You need an account to place orders</p>
                <Link to="/login">
                    <Button className="mt-6">Sign In</Button>
                </Link>
            </div>
        );
    }

    const restaurantId = items[0]?.restaurantId || "";
    const restaurantName = items[0]?.restaurantName || "";

    const handlePlaceOrder = async () => {
        if (!address.fullName || !address.phone || !address.line1 || !address.pincode) {
            toast.error("Please fill in all required address fields");
            return;
        }

        setLoading(true);
        try {
            const order = await placeOrder({
                userId: user!.id,
                restaurantId,
                restaurantName,
                items,
                subtotal,
                deliveryFee,
                tax,
                total,
                paymentMethod,
                deliveryAddress: address,
            });
            clearCart();
            toast.success("Order placed!", { description: `Order ${order.id} has been placed successfully.` });
            navigate(`/order/${order.id}`);
        } catch {
            toast.error("Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pb-20 md:pb-8">
            <div className="container py-6 max-w-4xl">
                <div className="flex items-center gap-3 mb-6">
                    <Link to="/cart" className="p-2 rounded-full hover:bg-muted transition-colors">
                        <ArrowLeft className="w-5 h-5 text-foreground" />
                    </Link>
                    <h1 className="font-heading font-bold text-2xl text-foreground">Checkout</h1>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left — Address + Payment */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Delivery Address */}
                        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                            <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 font-heading text-lg">
                                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <MapPin className="w-4 h-4 text-primary" />
                                        </div>
                                        Delivery Address
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="addr-name">Full Name *</Label>
                                            <Input id="addr-name" value={address.fullName} onChange={e => setAddress(a => ({ ...a, fullName: e.target.value }))} required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="addr-phone">Phone *</Label>
                                            <Input id="addr-phone" type="tel" value={address.phone} onChange={e => setAddress(a => ({ ...a, phone: e.target.value }))} required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="addr-line1">Address Line 1 *</Label>
                                        <Input id="addr-line1" placeholder="House No, Building, Street" value={address.line1} onChange={e => setAddress(a => ({ ...a, line1: e.target.value }))} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="addr-line2">Address Line 2</Label>
                                        <Input id="addr-line2" placeholder="Landmark, Area (optional)" value={address.line2 || ""} onChange={e => setAddress(a => ({ ...a, line2: e.target.value }))} />
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="addr-city">City *</Label>
                                            <Input id="addr-city" value={address.city} onChange={e => setAddress(a => ({ ...a, city: e.target.value }))} required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="addr-pin">Pincode *</Label>
                                            <Input id="addr-pin" value={address.pincode} onChange={e => setAddress(a => ({ ...a, pincode: e.target.value }))} required />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Payment Method */}
                        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
                            <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 font-heading text-lg">
                                        <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center">
                                            <CreditCard className="w-4 h-4 text-secondary" />
                                        </div>
                                        Payment Method
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                    {paymentOptions.map(opt => (
                                        <button
                                            key={opt.value}
                                            onClick={() => setPaymentMethod(opt.value)}
                                            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${paymentMethod === opt.value
                                                ? "border-primary bg-primary/5 shadow-sm"
                                                : "border-border hover:border-primary/30"
                                                }`}
                                        >
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${paymentMethod === opt.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                                                {opt.icon}
                                            </div>
                                            <div className="text-left">
                                                <p className="font-medium text-sm text-foreground">{opt.label}</p>
                                                <p className="text-xs text-muted-foreground">{opt.desc}</p>
                                            </div>
                                        </button>
                                    ))}
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>

                    {/* Right — Order Summary */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card sticky top-20">
                            <CardHeader>
                                <CardTitle className="font-heading text-lg">Order Summary</CardTitle>
                                <p className="text-sm text-muted-foreground">{restaurantName}</p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3 max-h-64 overflow-y-auto">
                                    {items.map(item => (
                                        <div key={item.id} className="flex items-center gap-3">
                                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                                                <p className="text-xs text-muted-foreground">×{item.quantity}</p>
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">₹{item.price * item.quantity}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-border pt-3 space-y-2 text-sm">
                                    <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>₹{subtotal}</span></div>
                                    <div className="flex justify-between text-muted-foreground"><span>Delivery Fee</span><span>₹{deliveryFee}</span></div>
                                    <div className="flex justify-between text-muted-foreground"><span>Taxes</span><span>₹{tax}</span></div>
                                    <div className="border-t border-border pt-2 flex justify-between font-heading font-bold text-foreground text-base">
                                        <span>Total</span><span>₹{total}</span>
                                    </div>
                                </div>

                                <Button onClick={handlePlaceOrder} className="w-full h-12 text-base font-semibold" disabled={loading}>
                                    {loading ? "Placing Order..." : `Place Order — ₹${total}`}
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
