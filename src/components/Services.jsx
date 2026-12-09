
import {
  Wifi, Waves, Coffee, Car, Utensils, Headphones
} from 'lucide-react'
import SectionTitle from './SectionTitle'

const services = [
  { icon: Wifi, title: 'Free Wi-Fi', desc: 'Stay connected wherever you are.' },
  { icon: Waves, title: 'Swimming Pool', desc: 'Relax and enjoy refreshing moments.' },
  { icon: Coffee, title: 'Room Service', desc: 'Comfort and convenience at your fingertips.' },
  { icon: Utensils, title: 'Restaurant', desc: 'Enjoy delicious meals during your stay.' },
  { icon: Car, title: 'Parking', desc: 'Convenient parking for your vehicle.' },
  { icon: Headphones, title: 'Guest Support', desc: 'Get help whenever you need it.' },
]

export default function Services() {
  return (
    <section className="py-24 bg-[#f0eee8] px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Our facilities"
          title="Everything You Need"
          description="Enjoy convenient facilities and thoughtful services designed around your comfort."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title}
              className="bg-white p-7 rounded-2xl flex gap-5 items-start hover:-translate-y-1 transition">
              <div className="text-[#c49a55] bg-[#faf3e8] p-4 rounded-xl">
                <Icon size={25} />
              </div>

              <div>
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-gray-500 text-sm mt-2">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
