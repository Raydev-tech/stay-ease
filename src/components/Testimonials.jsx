
import { Star } from 'lucide-react'
import SectionTitle from './SectionTitle'

const reviews = [
  {
    name: 'Sarah Johnson',
    location: 'Lagos, Nigeria',
    image: 'https://i.pravatar.cc/100?img=47',
    review: 'The experience was amazing! The hotel was beautiful and the service was excellent.',
  },
  {
    name: 'Michael David',
    location: 'Abuja, Nigeria',
    image: 'https://i.pravatar.cc/100?img=12',
    review: 'I had a wonderful stay. Everything was comfortable and exactly what I expected.',
  },
  {
    name: 'Grace Williams',
    location: 'Port Harcourt, Nigeria',
    image: 'https://i.pravatar.cc/100?img=44',
    review: 'A smooth experience from start to finish. I would definitely use StayEase again.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionTitle
        subtitle="Guest experiences"
        title="What Our Guests Say"
        description="We believe great hospitality starts with happy guests."
      />

      <div className="grid md:grid-cols-3 gap-7">
        {reviews.map(review => (
          <div key={review.name} className="bg-white shadow-sm rounded-2xl p-8">
            <div className="flex gap-1 text-[#c49a55]">
              {[1, 2, 3, 4, 5].map(n => (
                <Star key={n} size={17} fill="#c49a55" />
              ))}
            </div>

            <p className="text-gray-600 leading-relaxed mt-6">
              "{review.review}"
            </p>

            <div className="flex items-center gap-4 mt-7">
              <img src={review.image} alt={review.name}
                className="w-12 h-12 rounded-full object-cover" />

              <div>
                <h4 className="font-bold text-[#172b3a]">{review.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{review.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
