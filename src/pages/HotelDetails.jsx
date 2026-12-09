import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MapPin, Star, CheckCircle } from "lucide-react";
import { hotels } from "../data/hotels";

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const hotel = hotels.find((item) => item.id === Number(id));

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  if (!hotel) {
    return <div className="px-5 py-24 text-center">Hotel not found.</div>;
  }

  function handleBooking(e) {
    e.preventDefault();

    if (!checkIn || !checkOut || checkOut <= checkIn) {
      alert("Please select valid check-in and check-out dates.");
      return;
    }

    const booking = {
      reference: `ST-${Date.now()}`,
      hotelId: hotel.id,
      hotelName: hotel.name,
      location: hotel.location,
      price: hotel.price,
      checkIn,
      checkOut,
      guests,
      status: "Pending demo booking",
    };

    const previous = JSON.parse(localStorage.getItem("stayease-bookings") || "[]");
    localStorage.setItem(
      "stayease-bookings",
      JSON.stringify([...previous, booking])
    );

    navigate("/my-bookings");
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="h-[300px] w-full rounded-3xl object-cover md:h-[480px]"
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#f0ede5] px-4 py-2 text-xs font-semibold">
              {hotel.category}
            </span>
            <span className="flex items-center gap-1 text-sm">
              <Star size={16} fill="#d2a45f" color="#d2a45f" />
              {hotel.rating} ({hotel.reviews} reviews)
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold">
            {hotel.name}
          </h1>
          <p className="mt-3 flex items-center gap-2 text-sm text-[#858178]">
            <MapPin size={17} /> {hotel.location}
          </p>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-[#77746d]">
            {hotel.description}
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            What makes this stay special
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {["Comfortable accommodation", "Welcoming atmosphere", "Convenient location", "Memorable experience"].map((item) => (
              <p key={item} className="flex items-center gap-3 text-sm">
                <CheckCircle size={18} className="text-[#a77b3e]" />
                {item}
              </p>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleBooking}
          className="h-fit rounded-2xl border border-[#eeeae2] bg-white p-6 shadow-sm"
        >
          <p className="text-xs text-[#858178]">Starting from</p>
          <p className="mt-1 text-2xl font-bold">
            ₦{hotel.price.toLocaleString("en-NG")}
            <span className="text-xs font-normal text-[#858178]"> / night</span>
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold">Check-in</label>
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full rounded-xl border border-[#eeeae2] p-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold">Check-out</label>
              <input
                required
                type="date"
                min={checkIn || new Date().toISOString().split("T")[0]}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full rounded-xl border border-[#eeeae2] p-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold">Guests</label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-xl border border-[#eeeae2] p-3 text-sm"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>
          </div>

          <button className="mt-6 w-full rounded-full bg-[#29291f] py-4 text-sm font-bold text-white transition hover:bg-[#a77b3e]">
            Continue booking
          </button>
          <p className="mt-4 text-center text-xs text-[#858178]">
            Demo booking only. No payment will be collected.
          </p>
        </form>
      </div>
    </main>
  );
}