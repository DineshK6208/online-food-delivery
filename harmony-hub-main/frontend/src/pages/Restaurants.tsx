import { useState, useEffect } from "react";
import { catalogApi } from "@/lib/api";
import RestaurantCard from "@/components/RestaurantCard";
import { Restaurant } from "@/types/food";
import { Search, SlidersHorizontal } from "lucide-react";

const Restaurants = () => {
  const [allRestaurants, setAllRestaurants] = useState<Restaurant[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "veg" | "rating">("all");

  useEffect(() => {
    catalogApi.getRestaurants().then((res) => setAllRestaurants(res.data));
  }, []);

  const filtered = allRestaurants
    .filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.some(c => c.toLowerCase().includes(search.toLowerCase())))
    .filter(r => filter === "veg" ? r.isVeg : true)
    .sort((a, b) => filter === "rating" ? b.rating - a.rating : 0);

  const filters = [
    { key: "all" as const, label: "All" },
    { key: "rating" as const, label: "Top Rated" },
    { key: "veg" as const, label: "Pure Veg" },
  ];

  return (
    <div className="container py-6 pb-20 md:pb-8">
      <h1 className="font-heading font-bold text-2xl text-foreground">All Restaurants</h1>

      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center bg-card rounded-lg border border-border px-3">
          <Search className="w-4 h-4 text-muted-foreground mr-2" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search restaurants or cuisines..."
            className="w-full py-2.5 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex gap-2">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === f.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((r, i) => (
          <RestaurantCard key={r.id} restaurant={r} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 text-center">
          <SlidersHorizontal className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-heading font-semibold text-foreground">No restaurants found</p>
          <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default Restaurants;
