import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { BarChart3, ShoppingBag, Users, Store, TrendingUp, IndianRupee } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useOrders } from "@/contexts/OrderContext";
import { useReviews } from "@/contexts/ReviewContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { catalogApi } from "@/lib/api";

const statusColors: Record<string, string> = {
    placed: "bg-blue-100 text-blue-700",
    confirmed: "bg-indigo-100 text-indigo-700",
    preparing: "bg-yellow-100 text-yellow-700",
    out_for_delivery: "bg-orange-100 text-orange-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const AdminDashboard = () => {
    const { orders } = useOrders();
    const { reviews } = useReviews();
    const [restaurantCount, setRestaurantCount] = useState(0);

    useEffect(() => {
        catalogApi.getRestaurants().then((res) => setRestaurantCount(res.data.length));
    }, []);

    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const deliveredOrders = orders.filter(o => o.status === "delivered").length;
    const avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : "—";

    // Last 7 days data
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        const dayStr = date.toISOString().split("T")[0];
        const dayLabel = date.toLocaleDateString("en-IN", { weekday: "short" });
        const dayOrders = orders.filter(o => o.createdAt.startsWith(dayStr));
        return {
            day: dayLabel,
            orders: dayOrders.length,
            revenue: dayOrders.reduce((s, o) => s + o.total, 0),
        };
    });

    const stats = [
        { label: "Total Orders", value: orders.length, icon: <ShoppingBag className="w-5 h-5" />, color: "bg-primary/10 text-primary" },
        { label: "Revenue", value: `₹${totalRevenue.toLocaleString("en-IN")}`, icon: <IndianRupee className="w-5 h-5" />, color: "bg-secondary/15 text-secondary" },
        { label: "Delivered", value: deliveredOrders, icon: <TrendingUp className="w-5 h-5" />, color: "bg-green-100 text-green-700" },
        { label: "Restaurants", value: restaurantCount, icon: <Store className="w-5 h-5" />, color: "bg-accent/15 text-accent" },
    ];

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
                </div>
                <div className="relative container py-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-elevated">
                                <BarChart3 className="w-6 h-6 text-primary-foreground" />
                            </div>
                            <h1 className="font-heading text-3xl font-extrabold text-foreground">Admin Dashboard</h1>
                        </div>
                        <p className="text-muted-foreground">Platform overview and analytics</p>
                    </motion.div>
                </div>
            </section>

            <section className="container mt-6 space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, i) => (
                        <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                            <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                                <CardContent className="p-5">
                                    <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>{stat.icon}</div>
                                    <p className="text-2xl font-heading font-bold text-foreground">{stat.value}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardHeader><CardTitle className="font-heading text-base">Orders (Last 7 Days)</CardTitle></CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={240}>
                                    <BarChart data={last7Days}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                        <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                                        <YAxis tick={{ fontSize: 12 }} />
                                        <Tooltip />
                                        <Bar dataKey="orders" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardHeader><CardTitle className="font-heading text-base">Revenue (Last 7 Days)</CardTitle></CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={240}>
                                    <LineChart data={last7Days}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                        <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                                        <YAxis tick={{ fontSize: 12 }} />
                                        <Tooltip formatter={(val: number) => `₹${val}`} />
                                        <Line type="monotone" dataKey="revenue" stroke="hsl(var(--secondary))" strokeWidth={2} dot={{ r: 4 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Recent Orders */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                        <CardHeader><CardTitle className="font-heading text-base">Recent Orders</CardTitle></CardHeader>
                        <CardContent>
                            {orders.length === 0 ? (
                                <p className="text-center text-muted-foreground py-8">No orders yet</p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-border">
                                                <th className="text-left py-2 text-muted-foreground font-medium">Order ID</th>
                                                <th className="text-left py-2 text-muted-foreground font-medium">Restaurant</th>
                                                <th className="text-left py-2 text-muted-foreground font-medium">Status</th>
                                                <th className="text-right py-2 text-muted-foreground font-medium">Total</th>
                                                <th className="text-right py-2 text-muted-foreground font-medium">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orders.slice(0, 10).map(order => (
                                                <tr key={order.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                                                    <td className="py-3 font-mono text-xs">{order.id}</td>
                                                    <td className="py-3 text-foreground">{order.restaurantName}</td>
                                                    <td className="py-3">
                                                        <Badge className={`${statusColors[order.status] || ""} border-0 text-[10px] capitalize`}>
                                                            {order.status.replace(/_/g, " ")}
                                                        </Badge>
                                                    </td>
                                                    <td className="py-3 text-right font-semibold">₹{order.total}</td>
                                                    <td className="py-3 text-right text-muted-foreground text-xs">{new Date(order.createdAt).toLocaleDateString("en-IN")}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Avg Rating */}
                <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground">Average Platform Rating: <span className="text-foreground font-bold text-lg">{avgRating}</span> ⭐</p>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
