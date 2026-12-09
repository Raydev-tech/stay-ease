
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function subscribe(e) {
    e.preventDefault()

    if (!email.trim() || !email.includes('@')) {
      setMessage('Please enter a valid email address.')
      return
    }

    setMessage('Thanks for subscribing!')
    setEmail('')
  }

  return (
    <section className="px-5 md:px-8 pb-24">
      <div className="max-w-7xl mx-auto bg-[#172b3a] rounded-3xl p-10 md:p-16 text-center">
        <span className="text-[#e2bc7c] text-xs uppercase tracking-[3px] font-bold">
          Stay connected
        </span>

        <h2 className="text-white text-3xl md:text-4xl font-bold mt-4">
          Get Special Travel Offers
        </h2>

        <p className="text-gray-300 mt-4 max-w-xl mx-auto">
          Subscribe to our newsletter and discover exclusive offers and travel inspiration.
        </p>

        <form onSubmit={subscribe}
          className="max-w-xl mx-auto mt-8 flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 px-6 py-4 rounded-full outline-none text-[#172b3a] bg-white min-w-0"
            required
          />

          <button type="submit"
            className="bg-[#c49a55] text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#172b3a] transition">
            Subscribe
          </button>
        </form>

        {message && (
          <p role="status" className="text-[#e2bc7c] mt-4 text-sm">
            {message}
          </p>
        )}
      </div>
    </section>
  )
}
