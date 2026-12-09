
import { Search } from 'lucide-react'
import SectionTitle from './SectionTitle'
import HotelCard from './HotelCard'

export default function Hotels({ hotels, search, onReset }) {
  return (
    <section id="hotels" className="py-24 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionTitle
        subtitle="Handpicked for you"
        title={search ? `Hotels in ${search.location}` : 'Explore Our Featured Hotels'}
        description="Discover exceptional places to stay and make every trip memorable."
      />

      {search && (
        <div className="mb-8 flex flex-wrap justify-between items-center gap-3">
          <p className="text-gray-500 text-sm">
            {hotels.length} hotel(s) found · {search.guests} guest(s)
          </p>
          <p className="text-gray-500 text-sm">
            {search.checkIn} — {search.checkOut}
          </p>
        </div>
      )}

      {hotels.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map(hotel => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl">
          <Search size={45} className="mx-auto text-gray-300" />
          <h3 className="text-2xl font-bold mt-5">
            No hotels found
          </h3>
          <p className="text-gray-500 mt-2">
            Try searching for Lagos, Abuja or Lekki.
          </p>
          <button onClick={onReset}
            className="mt-6 bg-[#c49a55] text-white px-7 py-3 rounded-full">
            View All Hotels
          </button>
        </div>
      )}
    </section>
  )
}
