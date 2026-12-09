import { Link } from "react-router-dom";
import { MapPin, Star, ArrowUpRight } from "lucide-react";

export default function HotelCard({ hotel }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#eeeae2] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold">
          {hotel.category}
        </span>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{hotel.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
            <Star size={15} fill="#d2a45f" color="#d2a45f" />
            {hotel.rating}
          </span>
        </div>

        <p className="mb-5 flex items-center gap-1.5 text-sm text-[#858178]">
          <MapPin size={15} />
          {hotel.location}
        </p>

        <div className="flex items-center justify-between border-t border-[#eeeae2] pt-4">
          <div>
            <p className="text-xs text-[#858178]">Starting from</p>
            <p className="text-lg font-bold">
              ₦{hotel.price.toLocaleString("en-NG")}
              <span className="text-xs font-normal text-[#858178]"> / night</span>
            </p>
          </div>

          <Link
            to={`/hotel/${hotel.id}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#29291f] text-white transition hover:bg-[#a77b3e]"
            aria-label={`View ${hotel.name}`}
          >
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </article>
  );
}