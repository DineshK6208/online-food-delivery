import { useState, useEffect } from "react";
import { Search, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroFood from "@/assets/hero-food.jpg";
import { catalogApi } from "@/lib/api";
import RestaurantCard from "@/components/RestaurantCard";
import { Category, Offer, Restaurant } from "@/types/food";

const Index = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    catalogApi.getCategories().then((res) => setCategories(res.data));
    catalogApi.getOffers().then((res) => setOffers(res.data));
    catalogApi.getRestaurants().then((res) => setRestaurants(res.data));
  }, []);

  return (
    <div className="pb-20 md:pb-8">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroFood} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
        </div>
        <div className="relative container py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-lg"
          >
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-card leading-tight">
              Delicious food,<br />delivered <span className="text-accent">fast</span>
            </h1>
            <p className="mt-3 text-card/80 text-lg">
              Order from your favourite restaurants and get it delivered in minutes.
            </p>
            <div className="mt-6 flex items-center bg-card rounded-full shadow-elevated overflow-hidden">
              <div className="flex items-center gap-2 px-4 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm hidden sm:inline">HSR Layout</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex-1 flex items-center px-3">
                <Search className="w-4 h-4 text-muted-foreground mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Search restaurants or dishes..."
                  className="w-full py-3 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <button className="bg-primary text-primary-foreground px-6 py-3 font-medium text-sm hover:opacity-90 transition-opacity">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offers */}
      <section className="container mt-8">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * i }}
              className={`shrink-0 w-64 rounded-xl p-5 ${offer.bgColor === "primary"
                  ? "bg-primary text-primary-foreground"
                  : offer.bgColor === "secondary"
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-accent text-accent-foreground"
                }`}
            >
              <p className="font-heading font-extrabold text-2xl">{offer.title}</p>
              <p className="text-sm opacity-90">{offer.subtitle}</p>
              <p className="mt-2 text-xs font-mono opacity-75">Code: {offer.code}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mt-10">
        <h2 className="font-heading font-bold text-xl text-foreground">What's on your mind?</h2>
        <div className="mt-4 grid grid-cols-4 md:grid-cols-8 gap-3">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.03 * i }}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all"
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-xs font-medium text-foreground">{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Top Restaurants */}
      <section className="container mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-bold text-xl text-foreground">Top restaurants near you</h2>
          <Link to="/restaurants" className="text-sm font-medium text-primary hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {restaurants.map((r, i) => (
            <RestaurantCard key={r.id} restaurant={r} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
