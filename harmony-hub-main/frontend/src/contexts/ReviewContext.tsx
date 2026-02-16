import React, { createContext, useContext, useState, useCallback } from "react";
import { Review } from "@/types/food";
import { reviewApi } from "@/lib/api";

interface ReviewContextType {
    reviews: Review[];
    addReview: (review: { orderId: string; rating: number; comment: string }) => Promise<Review>;
    getReviewsForRestaurant: (restaurantId: string) => Promise<Review[]>;
    hasReviewed: (orderId: string) => Promise<boolean>;
    loadUserReviews: (userId: string) => Promise<void>;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [reviews, setReviews] = useState<Review[]>([]);

    const addReview = useCallback(async (input: { orderId: string; rating: number; comment: string }): Promise<Review> => {
        const res = await reviewApi.create(input);
        const review = res.data;
        setReviews((prev) => [review, ...prev]);
        return review;
    }, []);

    const getReviewsForRestaurant = useCallback(async (restaurantId: string) => {
        const res = await reviewApi.getForRestaurant(restaurantId);
        return res.data;
    }, []);

    const hasReviewed = useCallback(async (orderId: string) => {
        try {
            const res = await reviewApi.getForOrder(orderId);
            return res.data.length > 0;
        } catch {
            return false;
        }
    }, []);

    const loadUserReviews = useCallback(async (userId: string) => {
        const res = await reviewApi.getForUser(userId);
        setReviews(res.data);
    }, []);

    return (
        <ReviewContext.Provider value={{ reviews, addReview, getReviewsForRestaurant, hasReviewed, loadUserReviews }}>
            {children}
        </ReviewContext.Provider>
    );
};

export const useReviews = () => {
    const ctx = useContext(ReviewContext);
    if (!ctx) throw new Error("useReviews must be used within ReviewProvider");
    return ctx;
};
