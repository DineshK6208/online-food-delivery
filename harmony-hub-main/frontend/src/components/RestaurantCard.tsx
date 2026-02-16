import { Link } from "react-router-dom";
import { Star, Clock, MapPin, Leaf } from "lucide-react";
import { Restaurant } from "@/types/food";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface RestaurantCardProps {
  restaurant: Restaurant;
  index?: number;
}

const RestaurantCard = ({ restaurant, index = 0 }: RestaurantCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
    >
      <Link to={`/restaurant/${restaurant.id}`} className="group block">
        <div className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group-hover:-translate-y-1">
          <div className="relative h-44 overflow-hidden">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            {restaurant.offers.length > 0 && (
              <div className="absolute bottom-2 left-2">
                <Badge className="bg-primary text-primary-foreground font-semibold text-xs px-2 py-1">
                  {restaurant.offers[0]}
                </Badge>
              </div>
            )}
            {!restaurant.isOpen && (
              <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                <span className="text-card font-heading font-bold text-lg">Currently Closed</span>
              </div>
            )}
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-foreground truncate">{restaurant.name}</h3>
                <p className="text-sm text-muted-foreground truncate">{restaurant.cuisine.join(", ")}</p>
              </div>
              <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-0.5 rounded-md shrink-0">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="text-sm font-semibold">{restaurant.rating}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {restaurant.deliveryTime}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {restaurant.distance}
              </span>
              {restaurant.isVeg && (
                <span className="flex items-center gap-1 text-success">
                  <Leaf className="w-3.5 h-3.5" />
                  Pure Veg
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RestaurantCard;
