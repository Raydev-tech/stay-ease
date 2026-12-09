
import { CheckCircle, Star, Headphones, ShieldCheck } from 'lucide-react'
import SectionTitle from './SectionTitle'

const features = [
  {
    icon: CheckCircle,
    title: 'Easy Booking',
    description: 'Find and explore your favorite hotels with ease.',
  },
  {
    icon: Star,
    title: 'Best Experience',
    description: 'Discover carefully selected hotels and quality services.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Get assistance whenever you need it.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Booking',
    description: 'Enjoy a safe and convenient booking experience.',
  },
]

export default function Features() {
  return (
    <section id="about" className="bg-[#172b3a] py-24 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          light
          subtitle="Why StayEase"
          title="We Make Every Stay Special"
          description="Everything you need for a smooth, comfortable and memorable hotel experience."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition">
              <div className="w-14 h-14 bg-[#c49a55] text-white rounded-xl flex items-center justify-center">
                <Icon size={26} />
              </div>

              <h3 className="text-white font-bold text-xl mt-6">
                {title}
              </h3>

              <p className="text-gray-300 mt-3 leading-relaxed text-sm">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
