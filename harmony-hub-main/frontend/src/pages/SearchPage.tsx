import { useState, useEffect } from "react";
import { Search as SearchIcon } from "lucide-react";
import { catalogApi } from "@/lib/api";
import RestaurantCard from "@/components/RestaurantCard";
import { Restaurant, Category } from "@/types/food";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [allRestaurants, setAllRestaurants] = useState<Restaurant[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    catalogApi.getRestaurants().then((res) => setAllRestaurants(res.data));
    catalogApi.getCategories().then((res) => setCategories(res.data));
  }, []);

  const results = query.length > 0
    ? allRestaurants.filter(r =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.cuisine.some(c => c.toLowerCase().includes(query.toLowerCase()))
    )
    : [];

  return (
    <div className="container py-6 pb-20 md:pb-8">
      <div className="flex items-center bg-card rounded-xl border border-border px-4 shadow-card">
        <SearchIcon className="w-5 h-5 text-muted-foreground mr-3" />
        <input
          autoFocus
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search for restaurants, cuisines, dishes..."
          className="w-full py-4 text-base bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {query.length === 0 && (
        <div className="mt-8">
          <h2 className="font-heading font-bold text-lg text-foreground mb-4">Popular Cuisines</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setQuery(cat.name)}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card shadow-card hover:shadow-card-hover transition-all"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-xs font-medium text-foreground">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {query.length > 0 && (
        <div className="mt-6">
          <p className="text-sm text-muted-foreground mb-4">{results.length} results for "{query}"</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {results.map((r, i) => (
              <RestaurantCard key={r.id} restaurant={r} index={i} />
            ))}
          </div>
          {results.length === 0 && (
            <p className="text-center text-muted-foreground mt-12">No results found. Try a different search.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
