import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { hotels } from "../data/hotels";
import HotelCard from "../components/HotelCard";

export default function Explore() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("destination") || "");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("recommended");

  const filteredHotels = useMemo(() => {
    let results = hotels.filter((hotel) => {
      const matchesSearch =
        hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || hotel.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") results.sort((a, b) => a.price - b.price);
    if (sort === "high") results.sort((a, b) => b.price - a.price);
    if (sort === "rating") results.sort((a, b) => b.rating - a.rating);

    return results;
  }, [search, category, sort]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-16 lg:px-8">
      <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#b48b51]">
        FIND YOUR PERFECT STAY
      </p>
      <h1 className="font-display text-4xl font-semibold md:text-5xl">
        Explore stays
      </h1>
      <p className="mt-3 text-sm text-[#858178]">
        Browse our sample collection of hotels and destinations.
      </p>

      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#eeeae2] bg-white p-4 md:flex-row">
        <div className="flex flex-1 items-center gap-3 px-3">
          <Search className="text-[#b48b51]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search hotel or destination..."
            className="w-full py-2 text-sm outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-[#a77b3e]" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-[#eeeae2] px-3 py-3 text-sm outline-none"
          >
            {["All", "Luxury", "Resort", "Business", "Boutique"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-[#eeeae2] px-3 py-3 text-sm outline-none"
          >
            <option value="recommended">Recommended</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      <div className="mb-6 mt-10 flex items-center justify-between">
        <p className="text-sm text-[#77746d]">
          Showing <strong className="text-[#29291f]">{filteredHotels.length}</strong> stays
        </p>
      </div>

      {filteredHotels.length > 0 ? (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#d9d2c5] py-20 text-center">
          <h2 className="font-display text-2xl font-semibold">No stays found</h2>
          <p className="mt-2 text-sm text-[#858178]">
            Try another destination or category.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="mt-5 rounded-full bg-[#29291f] px-6 py-3 text-sm font-semibold text-white"
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}