import axios from "axios";

const API_BASE = "/api";

const api = axios.create({
    baseURL: API_BASE,
    headers: { "Content-Type": "application/json" },
});

// Attach token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("quickbite-token");
    if (token) {
        config.headers.Authorization = `Token ${token}`;
    }
    return config;
});

// ── Auth ──────────────────────────────────────────────

export const authApi = {
    register: (data: { name: string; email: string; phone: string; password: string }) =>
        api.post("/auth/register/", data),

    login: (data: { email: string; password: string }) =>
        api.post("/auth/login/", data),

    logout: () => api.post("/auth/logout/"),

    getProfile: () => api.get("/auth/profile/"),

    updateProfile: (data: { name?: string; phone?: string }) =>
        api.patch("/auth/profile/", data),
};

// ── Catalog ───────────────────────────────────────────

export const catalogApi = {
    getCategories: () => api.get("/categories/"),
    getOffers: () => api.get("/offers/"),
    getRestaurants: () => api.get("/restaurants/"),
    getRestaurant: (id: string | number) => api.get(`/restaurants/${id}/`),
    getMenu: (restaurantId: string | number) => api.get(`/restaurants/${restaurantId}/menu/`),
};

// ── Cart (Server-side) ───────────────────────────────

export const cartApi = {
    get: () => api.get("/cart/"),
    create: (restaurantId: string) => api.post("/cart/", { restaurantId }),
    clear: () => api.delete("/cart/"),
    addItem: (menuItemId: string, quantity: number = 1) =>
        api.post("/cart/items/", { menuItemId, quantity }),
    removeItem: (cartItemId: string) =>
        api.delete("/cart/items/", { data: { cartItemId } }),
};

// ── Orders ────────────────────────────────────────────

export interface PlaceOrderPayload {
    restaurantId: string;
    items: Array<{
        id: string;
        name: string;
        price: number;
        quantity: number;
        image: string;
        isVeg: boolean;
    }>;
    subtotal: number;
    deliveryFee: number;
    tax: number;
    total: number;
    paymentMethod: "cod" | "card" | "upi";
    deliveryAddress: {
        fullName: string;
        phone: string;
        line1: string;
        line2?: string;
        city: string;
        pincode: string;
    };
}

export const orderApi = {
    placeOrder: (data: PlaceOrderPayload) => api.post("/orders/", data),
    getOrders: () => api.get("/orders/"),
    getOrder: (id: string) => api.get(`/orders/${id}/`),
    updateStatus: (id: string, status: string) => api.patch(`/orders/${id}/`, { status }),
    assignDelivery: (id: string, deliveryPartnerId: string) =>
        api.patch(`/orders/${id}/assign/`, { deliveryPartnerId }),
    getAllOrders: () => api.get("/orders/all/"),
    getStatusHistory: (id: string) => api.get(`/orders/${id}/status-history/`),
};

// ── Reviews ───────────────────────────────────────────

export const reviewApi = {
    create: (data: { orderId: string; rating: number; comment: string }) =>
        api.post("/reviews/", data),
    getForRestaurant: (restaurantId: string | number) =>
        api.get(`/reviews/?restaurant=${restaurantId}`),
    getForOrder: (orderId: string) => api.get(`/reviews/?order=${orderId}`),
    getForUser: (userId: string) => api.get(`/reviews/?user=${userId}`),
};

// ── Payments ──────────────────────────────────────────

export const paymentApi = {
    list: () => api.get("/payments/"),
};

// ── Promo Codes ───────────────────────────────────────

export const promoApi = {
    list: () => api.get("/promo-codes/"),
    apply: (data: { code: string; orderId: string }) =>
        api.post("/promo-codes/apply/", data),
};

// ── Delivery ──────────────────────────────────────────

export const deliveryApi = {
    getProfile: () => api.get("/delivery-profile/"),
    updateProfile: (data: { vehicleType?: string; licenseNumber?: string }) =>
        api.post("/delivery-profile/", data),
    updateLocation: (lat: number, lng: number) =>
        api.patch("/delivery-profile/location/", { lat, lng }),
};

// ── Notifications ─────────────────────────────────────

export const notificationApi = {
    list: () => api.get("/notifications/"),
    markRead: (id: string) => api.patch(`/notifications/${id}/read/`),
};

// ── API Keys ──────────────────────────────────────────

export const apiKeyApi = {
    list: () => api.get("/api-keys/"),
    create: (name: string) => api.post("/api-keys/", { name }),
    revoke: (id: string) => api.delete(`/api-keys/${id}/`),
};

// ── Admin ─────────────────────────────────────────────

export const adminApi = {
    getStats: () => api.get("/admin/stats/"),
};

// ── Addresses ─────────────────────────────────────────

export const addressApi = {
    list: () => api.get("/addresses/"),
    create: (data: { full_name: string; phone: string; line1: string; line2?: string; city: string; pincode: string }) =>
        api.post("/addresses/", data),
    remove: (id: string) => api.delete(`/addresses/${id}/`),
};

export default api;
