import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search, MapPin, CalendarDays, Users, ArrowRight,
  ShieldCheck, Heart, Headphones, Sparkles
} from "lucide-react";
import { hotels } from "../data/hotels";
import HotelCard from "../components/HotelCard";

export default function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  function handleSearch(e) {
    e.preventDefault();

    const params = new URLSearchParams({
      destination,
      checkIn,
      checkOut,
      guests,
    });

    navigate(`/explore?${params.toString()}`);
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(20,24,21,.82), rgba(20,24,21,.35)), url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="relative mx-auto flex min-h-[650px] max-w-7xl flex-col justify-center px-5 py-24 lg:px-8">
          <div className="max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-[#f0d6a8]">
              <Sparkles size={14} />
              YOUR NEXT GETAWAY STARTS HERE
            </span>

            <h1 className="font-display text-5xl font-semibold leading-tight text-white md:text-7xl">
              Find a place
              <br />
              <span className="italic text-[#e6c38c]">worth staying.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/80 md:text-lg">
              Discover beautiful stays, explore new destinations and make
              every journey feel special.
            </p>

            <a
              href="#featured"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d7b477] px-7 py-4 text-sm font-bold text-[#29291f] transition hover:bg-white"
            >
              Explore stays <ArrowRight size={18} />
            </a>
          </div>

          <form
            onSubmit={handleSearch}
            className="mt-16 grid gap-3 rounded-2xl bg-white p-4 shadow-2xl md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_auto] lg:items-center lg:rounded-full lg:p-3"
          >
            <div className="flex items-center gap-3 rounded-xl px-4 py-3">
              <MapPin className="shrink-0 text-[#b48b51]" size={21} />
              <div className="min-w-0 flex-1">
                <label className="block text-xs font-bold">Destination</label>
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where are you going?"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#aaa69e]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3">
              <CalendarDays className="shrink-0 text-[#b48b51]" size={21} />
              <div className="min-w-0 flex-1">
                <label className="block text-xs font-bold">Check in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3">
              <CalendarDays className="shrink-0 text-[#b48b51]" size={21} />
              <div className="min-w-0 flex-1">
                <label className="block text-xs font-bold">Check out</label>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || undefined}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3">
              <Users className="shrink-0 text-[#b48b51]" size={21} />
              <div className="min-w-0 flex-1">
                <label className="block text-xs font-bold">Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-full bg-[#29291f] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#a77b3e]"
            >
              <Search size={18} />
              Search
            </button>
          </form>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#b48b51]">
              HANDPICKED FOR YOU
            </p>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">
              Featured stays
            </h2>
            <p className="mt-3 text-sm text-[#858178]">
              Discover some of our beautiful sample hotel listings.
            </p>
          </div>

          <button
            onClick={() => navigate("/explore")}
            className="flex items-center gap-2 text-sm font-bold text-[#a77b3e] hover:gap-3"
          >
            View all stays <ArrowRight size={17} />
          </button>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.slice(0, 3).map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </section>

      <section id="why-us" className="bg-[#f0ede5] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-xl text-center">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a77b3e]">
              THE STAYEASE DIFFERENCE
            </p>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">
              Travel with peace of mind
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#77746d]">
              We want finding your next stay to feel just as good as the trip itself.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "A smoother experience",
                text: "Explore stays through a simple, easy-to-use booking experience.",
              },
              {
                icon: Heart,
                title: "Stays worth remembering",
                text: "Discover places with thoughtful details and welcoming spaces.",
              },
              {
                icon: Headphones,
                title: "Here to help",
                text: "Our goal is to make planning your next getaway feel easier.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a77b3e]">
                  <item.icon size={25} />
                </div>
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#77746d]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#29291f] px-7 py-16 text-center md:px-16">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -left-16 h-80 w-80 rounded-full border border-white/10" />

          <p className="relative text-xs font-bold tracking-[0.2em] text-[#d7b477]">
            YOUR JOURNEY, YOUR WAY
          </p>
          <h2 className="relative mx-auto mt-5 max-w-2xl font-display text-4xl font-semibold text-white md:text-5xl">
            Your next favourite place is waiting.
          </h2>
          <button
            onClick={() => navigate("/explore")}
            className="relative mt-8 rounded-full bg-[#d7b477] px-8 py-4 text-sm font-bold text-[#29291f] transition hover:bg-white"
          >
            Discover stays
          </button>
        </div>
      </section>
    </>
  );
}