
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[700px] flex items-center pt-20">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=2000"
          alt="Luxury hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#102331]/65" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full py-24">
        <div className="max-w-3xl">
          <span className="text-[#e2bc7c] uppercase tracking-[4px] text-xs font-bold">
            Discover your perfect escape
          </span>

          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight mt-6">
            Find Your Perfect
            <span className="block text-[#e2bc7c]">
              Place to Stay.
            </span>
          </h1>

          <p className="text-gray-200 text-lg md:text-xl mt-6 max-w-xl leading-relaxed">
            Discover beautiful hotels, unforgettable destinations
            and exceptional experiences. Your next journey starts here.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a href="#search"
              className="bg-[#c49a55] text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#172b3a] transition">
              Explore Hotels <ArrowRight className="inline ml-2" size={18} />
            </a>

            <a href="#about"
              className="border border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#172b3a] transition">
              Discover More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
