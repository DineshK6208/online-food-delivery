import React, { createContext, useContext, useState, useCallback } from "react";
import { Order, OrderStatus, CartItem, Address } from "@/types/food";
import { orderApi } from "@/lib/api";

interface PlaceOrderInput {
    userId: string;
    restaurantId: string;
    restaurantName: string;
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    tax: number;
    total: number;
    paymentMethod: "cod" | "card" | "upi";
    deliveryAddress: Address;
}

interface OrderContextType {
    orders: Order[];
    placeOrder: (input: PlaceOrderInput) => Promise<Order>;
    getOrder: (id: string) => Promise<Order | undefined>;
    getUserOrders: (userId: string) => Promise<Order[]>;
    updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
    assignDeliveryPartner: (orderId: string, partnerId: string) => Promise<void>;
    getAllOrders: () => Promise<Order[]>;
    refreshOrders: () => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [orders, setOrders] = useState<Order[]>([]);

    const refreshOrders = useCallback(async () => {
        try {
            const res = await orderApi.getOrders();
            setOrders(res.data);
        } catch {
            // not authenticated or error
        }
    }, []);

    const placeOrder = useCallback(async (input: PlaceOrderInput): Promise<Order> => {
        const res = await orderApi.placeOrder({
            restaurantId: input.restaurantId,
            items: input.items.map((item) => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image,
                isVeg: item.isVeg,
            })),
            subtotal: input.subtotal,
            deliveryFee: input.deliveryFee,
            tax: input.tax,
            total: input.total,
            paymentMethod: input.paymentMethod,
            deliveryAddress: input.deliveryAddress,
        });
        const order = res.data;
        setOrders((prev) => [order, ...prev]);
        return order;
    }, []);

    const getOrder = useCallback(async (id: string) => {
        try {
            const res = await orderApi.getOrder(id);
            return res.data;
        } catch {
            return undefined;
        }
    }, []);

    const getUserOrders = useCallback(async (_userId: string) => {
        const res = await orderApi.getOrders();
        setOrders(res.data);
        return res.data;
    }, []);

    const updateOrderStatus = useCallback(async (orderId: string, status: OrderStatus) => {
        const res = await orderApi.updateStatus(orderId, status);
        setOrders((prev) =>
            prev.map((o) => (o.id === orderId ? res.data : o))
        );
    }, []);

    const assignDeliveryPartner = useCallback(async (orderId: string, partnerId: string) => {
        const res = await orderApi.assignDelivery(orderId, partnerId);
        setOrders((prev) =>
            prev.map((o) => (o.id === orderId ? res.data : o))
        );
    }, []);

    const getAllOrders = useCallback(async () => {
        const res = await orderApi.getAllOrders();
        return res.data;
    }, []);

    return (
        <OrderContext.Provider
            value={{ orders, placeOrder, getOrder, getUserOrders, updateOrderStatus, assignDeliveryPartner, getAllOrders, refreshOrders }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const ctx = useContext(OrderContext);
    if (!ctx) throw new Error("useOrders must be used within OrderProvider");
    return ctx;
};
