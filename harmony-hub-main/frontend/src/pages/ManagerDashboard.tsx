import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Store, Package, Clock, CheckCircle2, IndianRupee, ChefHat } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useOrders } from "@/contexts/OrderContext";
import { catalogApi } from "@/lib/api";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { OrderStatus, Restaurant, MenuItem } from "@/types/food";

const statusColors: Record<string, string> = {
    placed: "bg-blue-100 text-blue-700",
    confirmed: "bg-indigo-100 text-indigo-700",
    preparing: "bg-yellow-100 text-yellow-700",
    out_for_delivery: "bg-orange-100 text-orange-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
    placed: "confirmed",
    confirmed: "preparing",
    preparing: "out_for_delivery",
};

const ManagerDashboard = () => {
    const { orders, updateOrderStatus } = useOrders();
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [selectedRestaurant, setSelectedRestaurant] = useState("");
    const [items, setItems] = useState<MenuItem[]>([]);

    useEffect(() => {
        catalogApi.getRestaurants().then((res) => {
            setRestaurants(res.data);
            if (res.data.length > 0) setSelectedRestaurant(res.data[0].id);
        });
    }, []);

    useEffect(() => {
        if (selectedRestaurant) {
            catalogApi.getMenu(selectedRestaurant).then((res) => setItems(res.data));
        }
    }, [selectedRestaurant]);

    const restaurant = restaurants.find(r => r.id === selectedRestaurant);
    const restaurantOrders = orders.filter(o => o.restaurantId === selectedRestaurant);
    const revenue = restaurantOrders.reduce((s, o) => s + o.total, 0);
    const activeOrders = restaurantOrders.filter(o => !["delivered", "cancelled"].includes(o.status));
    const completedOrders = restaurantOrders.filter(o => o.status === "delivered").length;

    // Revenue by day
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        const dayStr = date.toISOString().split("T")[0];
        const dayLabel = date.toLocaleDateString("en-IN", { weekday: "short" });
        const dayOrders = restaurantOrders.filter(o => o.createdAt.startsWith(dayStr));
        return { day: dayLabel, revenue: dayOrders.reduce((s, o) => s + o.total, 0) };
    });

    const handleAdvanceStatus = async (orderId: string, currentStatus: OrderStatus) => {
        const next = nextStatus[currentStatus];
        if (next) {
            await updateOrderStatus(orderId, next);
            toast.success(`Order updated to "${next.replace(/_/g, " ")}"`);
        }
    };

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <section className="relative overflow-hidden bg-gradient-to-br from-secondary/10 via-background to-primary/10">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 right-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
                </div>
                <div className="relative container py-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shadow-elevated">
                                <Store className="w-6 h-6 text-secondary-foreground" />
                            </div>
                            <h1 className="font-heading text-3xl font-extrabold text-foreground">Restaurant Dashboard</h1>
                        </div>
                        <p className="text-muted-foreground">Manage your restaurant operations</p>
                    </motion.div>
                </div>
            </section>

            <section className="container mt-6 space-y-6">
                {/* Restaurant Selector */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {restaurants.map(r => (
                        <button
                            key={r.id}
                            onClick={() => setSelectedRestaurant(r.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedRestaurant === r.id ? "bg-secondary text-secondary-foreground" : "bg-card text-muted-foreground border border-border"
                                }`}
                        >
                            {r.name}
                        </button>
                    ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: "Total Orders", value: restaurantOrders.length, icon: <Package className="w-5 h-5" />, color: "bg-primary/10 text-primary" },
                        { label: "Revenue", value: `₹${revenue.toLocaleString("en-IN")}`, icon: <IndianRupee className="w-5 h-5" />, color: "bg-secondary/15 text-secondary" },
                        { label: "Completed", value: completedOrders, icon: <CheckCircle2 className="w-5 h-5" />, color: "bg-green-100 text-green-700" },
                        { label: "Rating", value: restaurant?.rating || "—", icon: <ChefHat className="w-5 h-5" />, color: "bg-accent/15 text-accent" },
                    ].map((stat, i) => (
                        <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                            <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                                <CardContent className="p-4">
                                    <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>{stat.icon}</div>
                                    <p className="text-xl font-heading font-bold text-foreground">{stat.value}</p>
                                    <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Active Orders */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardHeader>
                                <CardTitle className="font-heading text-base flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary" /> Active Orders ({activeOrders.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {activeOrders.length === 0 ? (
                                    <p className="text-center text-muted-foreground py-6">No active orders</p>
                                ) : (
                                    <div className="space-y-3">
                                        {activeOrders.map(order => (
                                            <div key={order.id} className="p-3 rounded-xl border border-border">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="font-mono text-xs text-muted-foreground">{order.id}</span>
                                                    <Badge className={`${statusColors[order.status]} border-0 text-[10px] capitalize`}>
                                                        {order.status.replace(/_/g, " ")}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-foreground">{order.items.map(i => `${i.name} ×${i.quantity}`).join(", ")}</p>
                                                <div className="flex items-center justify-between mt-2">
                                                    <span className="text-sm font-semibold text-foreground">₹{order.total}</span>
                                                    {nextStatus[order.status] && (
                                                        <Button size="sm" variant="outline" className="text-xs h-7" onClick={() => handleAdvanceStatus(order.id, order.status)}>
                                                            → {(nextStatus[order.status] || "").replace(/_/g, " ")}
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Revenue Chart */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardHeader><CardTitle className="font-heading text-base">Revenue (7 Days)</CardTitle></CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={240}>
                                    <BarChart data={last7Days}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                        <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                                        <YAxis tick={{ fontSize: 12 }} />
                                        <Tooltip formatter={(val: number) => `₹${val}`} />
                                        <Bar dataKey="revenue" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Menu Items */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                        <CardHeader><CardTitle className="font-heading text-base">Menu Items ({items.length})</CardTitle></CardHeader>
                        <CardContent>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {items.map(item => (
                                    <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl border border-border">
                                        <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-1.5">
                                                <span className={`w-3 h-3 rounded-sm border-2 ${item.isVeg ? "border-green-600" : "border-red-600"}`} />
                                                <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                                            </div>
                                            <p className="text-xs text-muted-foreground">{item.category} · ₹{item.price}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </section>
        </div>
    );
};

export default ManagerDashboard;
