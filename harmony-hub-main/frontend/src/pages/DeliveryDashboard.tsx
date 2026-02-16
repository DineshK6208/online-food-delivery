import { motion } from "framer-motion";
import { Bike, Package, MapPin, IndianRupee, CheckCircle2, Clock, Navigation } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useOrders } from "@/contexts/OrderContext";
import { useAuth } from "@/contexts/AuthContext";
import { OrderStatus } from "@/types/food";

const statusColors: Record<string, string> = {
    placed: "bg-blue-100 text-blue-700",
    confirmed: "bg-indigo-100 text-indigo-700",
    preparing: "bg-yellow-100 text-yellow-700",
    out_for_delivery: "bg-orange-100 text-orange-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const DeliveryDashboard = () => {
    const { orders, updateOrderStatus, assignDeliveryPartner } = useOrders();
    const { user } = useAuth();

    const partnerId = user?.id || "delivery-default";

    // Orders assigned to this delivery partner
    const myDeliveries = orders.filter(o => o.deliveryPartnerId === partnerId);
    const activeDelivery = myDeliveries.find(o => o.status === "out_for_delivery");
    const completedDeliveries = myDeliveries.filter(o => o.status === "delivered");
    const earnings = completedDeliveries.reduce((s, o) => s + o.deliveryFee, 0);

    // Available pickups (preparing orders not yet assigned)
    const availablePickups = orders.filter(
        o => o.status === "preparing" && !o.deliveryPartnerId
    );

    const handleAcceptDelivery = (orderId: string) => {
        assignDeliveryPartner(orderId, partnerId);
        updateOrderStatus(orderId, "out_for_delivery");
        toast.success("Delivery accepted!", { description: "Navigate to the restaurant for pickup." });
    };

    const handleMarkDelivered = (orderId: string) => {
        updateOrderStatus(orderId, "delivered");
        toast.success("Order delivered! 🎉", { description: "Earnings updated." });
    };

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <section className="relative overflow-hidden bg-gradient-to-br from-accent/10 via-background to-primary/10">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
                </div>
                <div className="relative container py-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shadow-elevated">
                                <Bike className="w-6 h-6 text-accent-foreground" />
                            </div>
                            <h1 className="font-heading text-3xl font-extrabold text-foreground">Delivery Dashboard</h1>
                        </div>
                        <p className="text-muted-foreground">Manage your deliveries and earnings</p>
                    </motion.div>
                </div>
            </section>

            <section className="container mt-6 space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                    {[
                        { label: "Total Deliveries", value: completedDeliveries.length, icon: <Package className="w-5 h-5" />, color: "bg-primary/10 text-primary" },
                        { label: "Earnings", value: `₹${earnings}`, icon: <IndianRupee className="w-5 h-5" />, color: "bg-secondary/15 text-secondary" },
                        { label: "Active", value: activeDelivery ? 1 : 0, icon: <Navigation className="w-5 h-5" />, color: "bg-accent/15 text-accent" },
                    ].map((stat, i) => (
                        <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                            <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                                <CardContent className="p-4 text-center">
                                    <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mx-auto mb-2`}>{stat.icon}</div>
                                    <p className="text-xl font-heading font-bold text-foreground">{stat.value}</p>
                                    <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Active Delivery */}
                {activeDelivery && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <Card className="border-2 border-primary bg-primary/5 shadow-card">
                            <CardHeader>
                                <CardTitle className="font-heading text-base flex items-center gap-2">
                                    <Navigation className="w-4 h-4 text-primary animate-pulse" /> Active Delivery
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-mono text-xs text-muted-foreground">{activeDelivery.id}</p>
                                        <p className="font-heading font-semibold text-foreground">{activeDelivery.restaurantName}</p>
                                    </div>
                                    <Badge className="bg-orange-100 text-orange-700 border-0">Out for Delivery</Badge>
                                </div>

                                <div className="bg-card rounded-xl p-4 space-y-2">
                                    <p className="text-sm font-medium text-foreground flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-primary" /> Deliver to:
                                    </p>
                                    <div className="text-sm text-muted-foreground pl-6">
                                        <p className="font-medium text-foreground">{activeDelivery.deliveryAddress.fullName}</p>
                                        <p>{activeDelivery.deliveryAddress.line1}</p>
                                        {activeDelivery.deliveryAddress.line2 && <p>{activeDelivery.deliveryAddress.line2}</p>}
                                        <p>{activeDelivery.deliveryAddress.city} — {activeDelivery.deliveryAddress.pincode}</p>
                                        <p>📞 {activeDelivery.deliveryAddress.phone}</p>
                                    </div>
                                </div>

                                <div className="text-sm text-muted-foreground">
                                    <p>Items: {activeDelivery.items.map(i => `${i.name} ×${i.quantity}`).join(", ")}</p>
                                    <p className="font-semibold text-foreground mt-1">Payment: <span className="capitalize">{activeDelivery.paymentMethod === "cod" ? "Cash on Delivery — ₹" + activeDelivery.total : "Prepaid"}</span></p>
                                </div>

                                <Button
                                    className="w-full h-11 font-semibold gap-2"
                                    onClick={() => handleMarkDelivered(activeDelivery.id)}
                                >
                                    <CheckCircle2 className="w-4 h-4" /> Mark as Delivered
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {/* Available Pickups */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                        <CardHeader>
                            <CardTitle className="font-heading text-base flex items-center gap-2">
                                <Clock className="w-4 h-4 text-secondary" /> Available Pickups ({availablePickups.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {availablePickups.length === 0 ? (
                                <p className="text-center text-muted-foreground py-6">No available deliveries right now</p>
                            ) : (
                                <div className="space-y-3">
                                    {availablePickups.map(order => (
                                        <div key={order.id} className="p-4 rounded-xl border border-border hover:border-accent/30 transition-all">
                                            <div className="flex items-center justify-between mb-2">
                                                <div>
                                                    <p className="font-heading font-semibold text-sm text-foreground">{order.restaurantName}</p>
                                                    <p className="font-mono text-[10px] text-muted-foreground">{order.id}</p>
                                                </div>
                                                <span className="text-sm font-bold text-foreground">₹{order.deliveryFee} fee</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground mb-2">
                                                📍 {order.deliveryAddress.line1}, {order.deliveryAddress.city}
                                            </p>
                                            <div className="flex items-center justify-between">
                                                <p className="text-xs text-muted-foreground">
                                                    {order.items.length} item{order.items.length > 1 ? "s" : ""} · ₹{order.total}
                                                </p>
                                                <Button
                                                    size="sm"
                                                    className="text-xs h-8 gap-1"
                                                    onClick={() => handleAcceptDelivery(order.id)}
                                                    disabled={!!activeDelivery}
                                                >
                                                    <Bike className="w-3 h-3" /> Accept
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Completed Deliveries */}
                {completedDeliveries.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardHeader>
                                <CardTitle className="font-heading text-base flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-600" /> Completed ({completedDeliveries.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    {completedDeliveries.slice(0, 10).map(order => (
                                        <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                                            <div>
                                                <p className="text-sm font-medium text-foreground">{order.restaurantName}</p>
                                                <p className="text-[10px] text-muted-foreground">{new Date(order.updatedAt).toLocaleString("en-IN")}</p>
                                            </div>
                                            <span className="text-sm font-semibold text-green-600">+₹{order.deliveryFee}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </section>
        </div>
    );
};

export default DeliveryDashboard;
