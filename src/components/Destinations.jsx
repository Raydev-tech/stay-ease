
import { ChevronRight } from 'lucide-react'
import SectionTitle from './SectionTitle'

const destinations = [
  {
    name: 'Lagos',
    hotels: '120+ Hotels',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700',
  },
  {
    name: 'Abuja',
    hotels: '85+ Hotels',
    image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=700',
  },
  {
    name: 'Dubai',
    hotels: '200+ Hotels',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700',
  },
  {
    name: 'Paris',
    hotels: '150+ Hotels',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700',
  },
]

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionTitle
        subtitle="Explore the world"
        title="Popular Destinations"
        description="Find your next adventure in some of the most exciting destinations."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {destinations.map(destination => (
          <a href="#hotels" key={destination.name}
            className="relative h-72 rounded-2xl overflow-hidden group">
            <img src={destination.image} alt={destination.name}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            <div className="absolute bottom-6 left-5 text-white">
              <h3 className="font-bold text-2xl">{destination.name}</h3>
              <p className="text-sm text-gray-200 mt-1">
                {destination.hotels}
              </p>
            </div>

            <ChevronRight className="absolute bottom-7 right-4 text-white" />
          </a>
        ))}
      </div>
    </section>
  )
}
