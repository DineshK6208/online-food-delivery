import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Package, ChefHat, Truck, CheckCircle2, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useOrders } from "@/contexts/OrderContext";
import { useReviews } from "@/contexts/ReviewContext";
import { Order, OrderStatus } from "@/types/food";

const statusSteps: { key: OrderStatus; label: string; icon: React.ReactNode }[] = [
    { key: "placed", label: "Order Placed", icon: <Package className="w-5 h-5" /> },
    { key: "confirmed", label: "Confirmed", icon: <CheckCircle2 className="w-5 h-5" /> },
    { key: "preparing", label: "Preparing", icon: <ChefHat className="w-5 h-5" /> },
    { key: "out_for_delivery", label: "Out for Delivery", icon: <Truck className="w-5 h-5" /> },
    { key: "delivered", label: "Delivered", icon: <CheckCircle2 className="w-5 h-5" /> },
];

function getStepIndex(status: OrderStatus): number {
    if (status === "cancelled") return -1;
    return statusSteps.findIndex(s => s.key === status);
}

const OrderTracking = () => {
    const { id } = useParams<{ id: string }>();
    const { getOrder, updateOrderStatus } = useOrders();
    const { hasReviewed } = useReviews();
    const [order, setOrder] = useState<Order | null>(null);
    const [reviewed, setReviewed] = useState(false);
    const [loading, setLoading] = useState(true);

    // Fetch order on mount
    useEffect(() => {
        if (!id) return;
        getOrder(id).then((o) => {
            setOrder(o || null);
            setLoading(false);
        });
    }, [id, getOrder]);

    // Check review status
    useEffect(() => {
        if (order) {
            hasReviewed(order.id).then(setReviewed);
        }
    }, [order, hasReviewed]);

    // Auto-progress demo: advance status every 8 seconds
    useEffect(() => {
        if (!order || order.status === "delivered" || order.status === "cancelled") return;
        const timer = setInterval(async () => {
            const currentIdx = getStepIndex(order.status);
            if (currentIdx < statusSteps.length - 1) {
                const nextStatus = statusSteps[currentIdx + 1].key;
                await updateOrderStatus(order.id, nextStatus);
                setOrder(prev => prev ? { ...prev, status: nextStatus, updatedAt: new Date().toISOString() } : prev);
            }
        }, 8000);
        return () => clearInterval(timer);
    }, [order, updateOrderStatus]);

    if (loading) {
        return (
            <div className="container py-20 text-center">
                <p className="text-muted-foreground">Loading order...</p>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="container py-20 text-center pb-24">
                <h2 className="font-heading font-bold text-xl text-foreground">Order not found</h2>
                <p className="text-muted-foreground mt-2">This order doesn't exist or has been removed.</p>
                <Link to="/"><Button className="mt-6">Go Home</Button></Link>
            </div>
        );
    }

    const currentStep = getStepIndex(order.status);
    const isDelivered = order.status === "delivered";

    return (
        <div className="pb-20 md:pb-8">
            <div className="container py-6 max-w-3xl">
                <div className="flex items-center gap-3 mb-6">
                    <Link to="/profile" className="p-2 rounded-full hover:bg-muted transition-colors">
                        <ArrowLeft className="w-5 h-5 text-foreground" />
                    </Link>
                    <div>
                        <h1 className="font-heading font-bold text-2xl text-foreground">Order {order.id}</h1>
                        <p className="text-sm text-muted-foreground">{order.restaurantName}</p>
                    </div>
                </div>

                {/* Status Stepper */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between relative">
                                {/* Progress bar */}
                                <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted">
                                    <motion.div
                                        className="h-full bg-primary"
                                        initial={{ width: "0%" }}
                                        animate={{ width: `${Math.max(0, (currentStep / (statusSteps.length - 1)) * 100)}%` }}
                                        transition={{ duration: 0.6, ease: "easeInOut" }}
                                    />
                                </div>

                                {statusSteps.map((step, i) => {
                                    const isActive = i <= currentStep;
                                    const isCurrent = i === currentStep;
                                    return (
                                        <div key={step.key} className="relative flex flex-col items-center z-10">
                                            <motion.div
                                                animate={{
                                                    scale: isCurrent ? [1, 1.15, 1] : 1,
                                                    backgroundColor: isActive
                                                        ? "hsl(var(--primary))"
                                                        : "hsl(var(--muted))",
                                                }}
                                                transition={{ duration: 0.4, repeat: isCurrent ? Infinity : 0, repeatDelay: 1 }}
                                                className={`w-10 h-10 rounded-full flex items-center justify-center ${isActive ? "text-primary-foreground" : "text-muted-foreground"
                                                    }`}
                                            >
                                                {step.icon}
                                            </motion.div>
                                            <span className={`text-[10px] sm:text-xs mt-2 font-medium text-center ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                                                {step.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                    {/* Order Items */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card h-full">
                            <CardContent className="p-5">
                                <h3 className="font-heading font-semibold text-foreground mb-3">Items Ordered</h3>
                                <div className="space-y-3">
                                    {order.items.map(item => (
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

                                <div className="border-t border-border mt-4 pt-3 space-y-1 text-sm">
                                    <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>₹{order.subtotal}</span></div>
                                    <div className="flex justify-between text-muted-foreground"><span>Delivery</span><span>₹{order.deliveryFee}</span></div>
                                    <div className="flex justify-between text-muted-foreground"><span>Tax</span><span>₹{order.tax}</span></div>
                                    <div className="border-t pt-2 flex justify-between font-heading font-bold text-foreground">
                                        <span>Total</span><span>₹{order.total}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Delivery Info */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card h-full">
                            <CardContent className="p-5 space-y-4">
                                <div>
                                    <h3 className="font-heading font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-primary" /> Delivery Address
                                    </h3>
                                    <div className="text-sm text-muted-foreground space-y-0.5">
                                        <p className="font-medium text-foreground">{order.deliveryAddress.fullName}</p>
                                        <p>{order.deliveryAddress.line1}</p>
                                        {order.deliveryAddress.line2 && <p>{order.deliveryAddress.line2}</p>}
                                        <p>{order.deliveryAddress.city} — {order.deliveryAddress.pincode}</p>
                                        <p>{order.deliveryAddress.phone}</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-heading font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-secondary" /> Order Details
                                    </h3>
                                    <div className="text-sm text-muted-foreground space-y-1">
                                        <p>Payment: <span className="text-foreground font-medium capitalize">{order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod.toUpperCase()}</span></p>
                                        <p>Placed: <span className="text-foreground">{new Date(order.createdAt).toLocaleString("en-IN")}</span></p>
                                    </div>
                                </div>

                                {isDelivered && !reviewed && (
                                    <Link to={`/review/${order.id}`}>
                                        <Button className="w-full mt-2">Rate & Review</Button>
                                    </Link>
                                )}
                                {isDelivered && reviewed && (
                                    <p className="text-center text-sm text-muted-foreground mt-2">You've reviewed this order</p>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default OrderTracking;
