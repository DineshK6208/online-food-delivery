export interface Restaurant {
  id: string;
  name: string;
  image: string;
  description?: string;
  address?: string;
  cuisine: string[];
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  distance: string;
  isVeg: boolean;
  isOpen: boolean;
  isApproved?: boolean;
  priceForTwo: number;
  offers: string[];
  lat?: number;
  lng?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  rating: number;
  isPopular?: boolean;
  isAvailable?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: string;
  restaurantName: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  isActive?: boolean;
}

export interface Offer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  bgColor: string;
}

export interface Address {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  pincode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  mobile?: string;
  role: "customer" | "admin" | "manager" | "delivery";
  createdAt: string;
  addresses: Address[];
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isVeg: boolean;
  itemName?: string;
  totalPrice?: number;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface OrderStatusHistoryEntry {
  id: string;
  status: string;
  changedAt: string;
}

export interface Order {
  id: string;
  orderNumber?: string;
  userId: string;
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  totalAmount?: number;
  deliveryCharge?: number;
  taxAmount?: number;
  discountAmount?: number;
  finalAmount?: number;
  status: OrderStatus;
  paymentMethod: "cod" | "card" | "upi";
  deliveryAddress: Address;
  createdAt: string;
  updatedAt: string;
  placedAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;
  deliveryPartnerId?: string;
  statusHistory?: OrderStatusHistoryEntry[];
}

export interface Review {
  id: string;
  orderId: string;
  userId: string;
  userName: string;
  restaurantId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface Payment {
  id: string;
  orderId: string;
  paymentMethod: string;
  transactionId: string;
  amount: number;
  status: "pending" | "completed" | "failed" | "refunded";
  createdAt: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discountType: "percentage" | "flat";
  discountValue: number;
  minOrderAmount: number;
  expiryDate?: string;
  isActive: boolean;
}

export interface DeliveryProfile {
  id: string;
  vehicleType: string;
  licenseNumber: string;
  isAvailable: boolean;
  createdAt: string;
}
