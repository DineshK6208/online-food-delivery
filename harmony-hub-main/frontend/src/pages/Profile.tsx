import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Phone, Package, LogOut, Edit2, Check, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/contexts/OrderContext";
import { useReviews } from "@/contexts/ReviewContext";
import { Order } from "@/types/food";

const statusColors: Record<string, string> = {
    placed: "bg-blue-100 text-blue-700",
    confirmed: "bg-indigo-100 text-indigo-700",
    preparing: "bg-yellow-100 text-yellow-700",
    out_for_delivery: "bg-orange-100 text-orange-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const Profile = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, logout, updateProfile } = useAuth();
    const { getUserOrders } = useOrders();
    const { hasReviewed } = useReviews();

    const [editing, setEditing] = useState(false);
    const [editName, setEditName] = useState(user?.name || "");
    const [editPhone, setEditPhone] = useState(user?.phone || "");
    const [orders, setOrders] = useState<Order[]>([]);
    const [reviewedMap, setReviewedMap] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (user) {
            getUserOrders(user.id).then((data) => {
                setOrders(data);
                // Check review status for delivered orders
                Promise.all(
                    data
                        .filter((o: Order) => o.status === "delivered")
                        .map((o: Order) => hasReviewed(o.id).then((r) => ({ id: o.id, reviewed: r })))
                ).then((results) => {
                    const map: Record<string, boolean> = {};
                    results.forEach((r) => (map[r.id] = r.reviewed));
                    setReviewedMap(map);
                });
            });
        }
    }, [user, getUserOrders, hasReviewed]);

    if (!isAuthenticated || !user) {
        return (
            <div className="container py-20 text-center pb-24">
                <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="font-heading font-bold text-xl text-foreground">Sign in to view your profile</h2>
                <Link to="/login"><Button className="mt-6">Sign In</Button></Link>
            </div>
        );
    }

    const handleSave = async () => {
        if (!editName.trim() || !editPhone.trim()) {
            toast.error("Name and phone are required");
            return;
        }
        await updateProfile({ name: editName.trim(), phone: editPhone.trim() });
        setEditing(false);
        toast.success("Profile updated!");
    };

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully");
        navigate("/");
    };

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
                </div>
                <div className="relative container py-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-elevated text-primary-foreground font-heading font-extrabold text-2xl">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-foreground">{user.name}</h1>
                                    <p className="text-muted-foreground text-sm">Member since {new Date(user.createdAt).toLocaleDateString("en-IN", { year: "numeric", month: "long" })}</p>
                                </div>
                            </div>
                            <Button variant="outline" className="gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={handleLogout}>
                                <LogOut className="w-4 h-4" /> Logout
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="container mt-6">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Profile Info */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardHeader className="flex-row items-center justify-between">
                                <CardTitle className="font-heading text-lg">Personal Info</CardTitle>
                                {!editing ? (
                                    <Button variant="ghost" size="icon" onClick={() => { setEditing(true); setEditName(user.name); setEditPhone(user.phone); }}>
                                        <Edit2 className="w-4 h-4" />
                                    </Button>
                                ) : (
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="icon" onClick={handleSave}><Check className="w-4 h-4 text-success" /></Button>
                                        <Button variant="ghost" size="icon" onClick={() => setEditing(false)}><X className="w-4 h-4 text-destructive" /></Button>
                                    </div>
                                )}
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <User className="w-4 h-4 text-muted-foreground shrink-0" />
                                    {editing ? (
                                        <Input value={editName} onChange={e => setEditName(e.target.value)} className="h-8" />
                                    ) : (
                                        <span className="text-sm text-foreground">{user.name}</span>
                                    )}
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                                    <span className="text-sm text-foreground">{user.email}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                                    {editing ? (
                                        <Input value={editPhone} onChange={e => setEditPhone(e.target.value)} className="h-8" />
                                    ) : (
                                        <span className="text-sm text-foreground">{user.phone}</span>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Order History */}
                    <div className="lg:col-span-2">
                        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                            <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                                <CardHeader>
                                    <CardTitle className="font-heading text-lg flex items-center gap-2">
                                        <Package className="w-5 h-5 text-primary" /> Order History
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    {orders.length === 0 ? (
                                        <div className="text-center py-10">
                                            <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                                            <p className="text-muted-foreground">No orders yet</p>
                                            <Link to="/restaurants"><Button variant="outline" className="mt-4">Browse Restaurants</Button></Link>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {orders.map((order, i) => (
                                                <motion.div
                                                    key={order.id}
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                >
                                                    <Link to={`/order/${order.id}`} className="block">
                                                        <div className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all">
                                                            <div className="flex-1 min-w-0">
                                                                <div className="flex items-center gap-2 flex-wrap">
                                                                    <p className="font-heading font-semibold text-sm text-foreground">{order.restaurantName}</p>
                                                                    <Badge className={`${statusColors[order.status] || ""} border-0 text-[10px] capitalize`}>
                                                                        {order.status.replace(/_/g, " ")}
                                                                    </Badge>
                                                                </div>
                                                                <p className="text-xs text-muted-foreground mt-1">
                                                                    {order.items.map(i => i.name).join(", ")}
                                                                </p>
                                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                                    {new Date(order.createdAt).toLocaleDateString("en-IN")} · ₹{order.total}
                                                                </p>
                                                            </div>
                                                            {order.status === "delivered" && !reviewedMap[order.id] && (
                                                                <Link to={`/review/${order.id}`} onClick={e => e.stopPropagation()}>
                                                                    <Button size="sm" variant="outline" className="text-xs">Review</Button>
                                                                </Link>
                                                            )}
                                                        </div>
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Profile;
