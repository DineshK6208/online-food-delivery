import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/contexts/OrderContext";
import { useReviews } from "@/contexts/ReviewContext";
import { Order } from "@/types/food";

const ReviewPage = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const { getOrder } = useOrders();
    const { addReview, hasReviewed } = useReviews();

    const [rating, setRating] = useState(0);
    const [hoveredStar, setHoveredStar] = useState(0);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [order, setOrder] = useState<Order | null>(null);
    const [alreadyReviewed, setAlreadyReviewed] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {
        if (!orderId) { setPageLoading(false); return; }
        Promise.all([
            getOrder(orderId),
            hasReviewed(orderId),
        ]).then(([o, r]) => {
            setOrder(o || null);
            setAlreadyReviewed(r);
        }).finally(() => setPageLoading(false));
    }, [orderId, getOrder, hasReviewed]);

    if (!isAuthenticated) {
        return (
            <div className="container py-20 text-center pb-24">
                <h2 className="font-heading font-bold text-xl text-foreground">Please sign in</h2>
                <Link to="/login"><Button className="mt-6">Sign In</Button></Link>
            </div>
        );
    }

    if (pageLoading) {
        return <div className="container py-20 text-center"><p className="text-muted-foreground">Loading...</p></div>;
    }

    if (!order) {
        return (
            <div className="container py-20 text-center pb-24">
                <h2 className="font-heading font-bold text-xl text-foreground">Order not found</h2>
                <Link to="/profile"><Button className="mt-6">My Orders</Button></Link>
            </div>
        );
    }

    if (alreadyReviewed) {
        return (
            <div className="container py-20 text-center pb-24">
                <h2 className="font-heading font-bold text-xl text-foreground">Already reviewed!</h2>
                <p className="text-muted-foreground mt-2">You've already submitted a review for this order.</p>
                <Link to={`/order/${order.id}`}><Button className="mt-6">View Order</Button></Link>
            </div>
        );
    }

    const handleSubmit = async () => {
        if (rating === 0) {
            toast.error("Please select a rating");
            return;
        }
        if (!comment.trim()) {
            toast.error("Please write a comment");
            return;
        }

        setLoading(true);
        try {
            await addReview({
                orderId: order.id,
                rating,
                comment: comment.trim(),
            });
            toast.success("Review submitted!", { description: "Thank you for your feedback!" });
            navigate(`/order/${order.id}`);
        } catch {
            toast.error("Failed to submit review");
        } finally {
            setLoading(false);
        }
    };

    const ratingLabels = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

    return (
        <div className="pb-20 md:pb-8">
            <div className="container py-6 max-w-xl">
                <div className="flex items-center gap-3 mb-6">
                    <Link to={`/order/${order.id}`} className="p-2 rounded-full hover:bg-muted transition-colors">
                        <ArrowLeft className="w-5 h-5 text-foreground" />
                    </Link>
                    <div>
                        <h1 className="font-heading font-bold text-2xl text-foreground">Rate Your Order</h1>
                        <p className="text-sm text-muted-foreground">{order.restaurantName}</p>
                    </div>
                </div>

                {/* Order Summary */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card mb-6">
                        <CardContent className="p-4">
                            <div className="flex gap-3 flex-wrap">
                                {order.items.map(item => (
                                    <div key={item.id} className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
                                        <img src={item.image} alt={item.name} className="w-8 h-8 rounded object-cover" />
                                        <span className="text-sm text-foreground">{item.name} ×{item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Rating */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card mb-6">
                        <CardContent className="p-6 text-center">
                            <h3 className="font-heading font-semibold text-foreground mb-4">How was your food?</h3>
                            <div className="flex justify-center gap-2 mb-3">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <motion.button
                                        key={star}
                                        whileHover={{ scale: 1.2 }}
                                        whileTap={{ scale: 0.9 }}
                                        onMouseEnter={() => setHoveredStar(star)}
                                        onMouseLeave={() => setHoveredStar(0)}
                                        onClick={() => setRating(star)}
                                        className="p-1"
                                    >
                                        <Star
                                            className={`w-10 h-10 transition-colors ${star <= (hoveredStar || rating)
                                                ? "text-accent fill-accent"
                                                : "text-muted-foreground/30"
                                                }`}
                                        />
                                    </motion.button>
                                ))}
                            </div>
                            {(hoveredStar || rating) > 0 && (
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-sm font-medium text-foreground"
                                >
                                    {ratingLabels[hoveredStar || rating]}
                                </motion.p>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Comment */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card mb-6">
                        <CardContent className="p-6">
                            <h3 className="font-heading font-semibold text-foreground mb-3">Write a review</h3>
                            <Textarea
                                placeholder="Tell us about your experience..."
                                value={comment}
                                onChange={e => setComment(e.target.value)}
                                rows={4}
                                className="resize-none"
                            />
                        </CardContent>
                    </Card>
                </motion.div>

                <Button onClick={handleSubmit} className="w-full h-12 text-base font-semibold gap-2" disabled={loading}>
                    <Send className="w-4 h-4" />
                    {loading ? "Submitting..." : "Submit Review"}
                </Button>
            </div>
        </div>
    );
};

export default ReviewPage;
