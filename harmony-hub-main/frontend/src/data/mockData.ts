import { Restaurant, MenuItem, CartItem, Category, Offer } from "@/types/food";

export const categories: Category[] = [
  { id: "1", name: "Pizza", icon: "🍕", image: "" },
  { id: "2", name: "Burger", icon: "🍔", image: "" },
  { id: "3", name: "Sushi", icon: "🍣", image: "" },
  { id: "4", name: "Indian", icon: "🍛", image: "" },
  { id: "5", name: "Chinese", icon: "🥡", image: "" },
  { id: "6", name: "Salad", icon: "🥗", image: "" },
  { id: "7", name: "Dessert", icon: "🍰", image: "" },
  { id: "8", name: "Biryani", icon: "🍚", image: "" },
];

export const offers: Offer[] = [
  { id: "1", title: "50% OFF", subtitle: "up to ₹100", code: "WELCOME50", bgColor: "primary" },
  { id: "2", title: "FREE Delivery", subtitle: "on orders above ₹199", code: "FREEDEL", bgColor: "secondary" },
  { id: "3", title: "₹75 OFF", subtitle: "on first order", code: "NEW75", bgColor: "accent" },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    cuisine: ["Italian", "Pizza"],
    rating: 4.5,
    reviewCount: 1240,
    deliveryTime: "25-30 min",
    deliveryFee: 30,
    distance: "1.2 km",
    isVeg: false,
    isOpen: true,
    priceForTwo: 400,
    offers: ["50% OFF up to ₹100"],
  },
  {
    id: "2",
    name: "Sushi Sensations",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop",
    cuisine: ["Japanese", "Sushi"],
    rating: 4.8,
    reviewCount: 890,
    deliveryTime: "30-40 min",
    deliveryFee: 50,
    distance: "2.5 km",
    isVeg: false,
    isOpen: true,
    priceForTwo: 800,
    offers: ["FREE delivery"],
  },
  {
    id: "3",
    name: "Spice Garden",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop",
    cuisine: ["Indian", "North Indian"],
    rating: 4.3,
    reviewCount: 2100,
    deliveryTime: "20-25 min",
    deliveryFee: 20,
    distance: "0.8 km",
    isVeg: true,
    isOpen: true,
    priceForTwo: 350,
    offers: ["₹75 OFF on first order"],
  },
  {
    id: "4",
    name: "Burger Barn",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    cuisine: ["American", "Burgers"],
    rating: 4.1,
    reviewCount: 760,
    deliveryTime: "15-20 min",
    deliveryFee: 25,
    distance: "0.5 km",
    isVeg: false,
    isOpen: true,
    priceForTwo: 300,
    offers: [],
  },
  {
    id: "5",
    name: "Dragon Wok",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600&h=400&fit=crop",
    cuisine: ["Chinese", "Asian"],
    rating: 4.4,
    reviewCount: 1560,
    deliveryTime: "25-35 min",
    deliveryFee: 35,
    distance: "1.8 km",
    isVeg: false,
    isOpen: true,
    priceForTwo: 450,
    offers: ["20% OFF"],
  },
  {
    id: "6",
    name: "Green Bowl",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
    cuisine: ["Healthy", "Salads"],
    rating: 4.6,
    reviewCount: 430,
    deliveryTime: "15-20 min",
    deliveryFee: 15,
    distance: "0.3 km",
    isVeg: true,
    isOpen: true,
    priceForTwo: 350,
    offers: ["FREE delivery"],
  },
];

export const menuItems: Record<string, MenuItem[]> = {
  "1": [
    { id: "m1", name: "Margherita Pizza", description: "Classic tomato, mozzarella, fresh basil", price: 249, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop", category: "Pizzas", isVeg: true, rating: 4.5, isPopular: true },
    { id: "m2", name: "Pepperoni Pizza", description: "Loaded pepperoni with mozzarella", price: 349, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop", category: "Pizzas", isVeg: false, rating: 4.7, isPopular: true },
    { id: "m3", name: "Garlic Bread", description: "Crispy garlic bread with herbs", price: 129, image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=300&h=200&fit=crop", category: "Sides", isVeg: true, rating: 4.2 },
    { id: "m4", name: "BBQ Chicken Pizza", description: "Smoky BBQ chicken with onions", price: 399, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop", category: "Pizzas", isVeg: false, rating: 4.6, isPopular: true },
    { id: "m5", name: "Tiramisu", description: "Classic Italian coffee dessert", price: 199, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop", category: "Desserts", isVeg: true, rating: 4.8 },
  ],
  "2": [
    { id: "s1", name: "Salmon Nigiri", description: "Fresh salmon on seasoned rice", price: 299, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop", category: "Nigiri", isVeg: false, rating: 4.9, isPopular: true },
    { id: "s2", name: "California Roll", description: "Crab, avocado, cucumber", price: 349, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=200&fit=crop", category: "Rolls", isVeg: false, rating: 4.6 },
    { id: "s3", name: "Miso Soup", description: "Traditional Japanese soup", price: 149, image: "https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=300&h=200&fit=crop", category: "Soups", isVeg: true, rating: 4.3 },
  ],
  "3": [
    { id: "i1", name: "Paneer Butter Masala", description: "Rich creamy tomato gravy with paneer", price: 249, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop", category: "Main Course", isVeg: true, rating: 4.5, isPopular: true },
    { id: "i2", name: "Dal Makhani", description: "Slow-cooked black lentils", price: 199, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop", category: "Main Course", isVeg: true, rating: 4.4 },
    { id: "i3", name: "Garlic Naan", description: "Freshly baked garlic naan", price: 49, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop", category: "Breads", isVeg: true, rating: 4.6 },
  ],
};

// Add default menus for restaurants without specific menus
["4", "5", "6"].forEach(id => {
  menuItems[id] = [
    { id: `${id}-1`, name: "Special Combo", description: "Chef's special combo meal", price: 299, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop", category: "Combos", isVeg: false, rating: 4.3, isPopular: true },
    { id: `${id}-2`, name: "Classic Meal", description: "A classic meal with sides", price: 199, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=200&fit=crop", category: "Meals", isVeg: true, rating: 4.1 },
  ];
});
