import { useEffect, useState } from "react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(
      JSON.parse(localStorage.getItem("stayease-bookings") || "[]")
    );
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-16">
      <h1 className="font-display text-4xl font-semibold">My bookings</h1>
      <p className="mt-3 text-sm text-[#858178]">
        Your demo reservations are saved in this browser.
      </p>

      {bookings.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#d9d2c5] p-12 text-center">
          <h2 className="font-display text-2xl">No bookings yet</h2>
          <p className="mt-2 text-sm text-[#858178]">
            Explore stays and make your first demo reservation.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-4">
          {bookings.map((booking) => (
            <article key={booking.reference} className="rounded-2xl border border-[#eeeae2] bg-white p-6">
              <div className="flex flex-wrap justify-between gap-3">
                <h2 className="font-display text-xl font-semibold">{booking.hotelName}</h2>
                <span className="rounded-full bg-[#f0ede5] px-3 py-1 text-xs">
                  {booking.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-[#858178]">{booking.location}</p>
              <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
                <p>Reference: <strong>{booking.reference}</strong></p>
                <p>Check-in: <strong>{booking.checkIn}</strong></p>
                <p>Check-out: <strong>{booking.checkOut}</strong></p>
                <p>Guests: <strong>{booking.guests}</strong></p>
                <p>Price per night: <strong>₦{booking.price.toLocaleString("en-NG")}</strong></p>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}