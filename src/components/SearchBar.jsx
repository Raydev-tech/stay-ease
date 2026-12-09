
import { useState } from 'react'
import { Search, MapPin, CalendarDays, Users } from 'lucide-react'

export default function SearchBar({ onSearch }) {
  const [location, setLocation] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')

  const today = new Date().toLocaleDateString('en-CA')

  function handleSearch(e) {
    e.preventDefault()

    if (!location.trim()) {
      alert('Please enter a destination')
      return
    }

    if (!checkIn || !checkOut) {
      alert('Please select your check-in and check-out dates')
      return
    }

    if (checkIn < today) {
      alert('Check-in date cannot be in the past')
      return
    }

    if (checkOut <= checkIn) {
      alert('Check-out must be after check-in')
      return
    }

    onSearch({
      location: location.trim(),
      checkIn,
      checkOut,
      guests,
    })
  }

  function resetSearch() {
    setLocation('')
    setCheckIn('')
    setCheckOut('')
    setGuests('2')
    onSearch(null)
  }

  return (
    <section id="search" className="relative z-20 -mt-12 px-5">
      <form onSubmit={handleSearch}
        className="max-w-6xl mx-auto bg-white shadow-2xl rounded-2xl p-5 md:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase">
            Destination
          </label>
          <div className="flex items-center gap-2 mt-3">
            <MapPin className="text-[#c49a55]" size={20} />
            <input value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Where to?"
              className="w-full outline-none text-sm min-w-0" />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase">
            Check In
          </label>
          <div className="flex items-center gap-2 mt-3">
            <CalendarDays className="text-[#c49a55]" size={20} />
            <input type="date" min={today} value={checkIn}
              onChange={e => {
                setCheckIn(e.target.value)
                if (checkOut && e.target.value >= checkOut) {
                  setCheckOut('')
                }
              }}
              className="w-full outline-none text-sm min-w-0" required />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase">
            Check Out
          </label>
          <div className="flex items-center gap-2 mt-3">
            <CalendarDays className="text-[#c49a55]" size={20} />
            <input type="date" min={checkIn || today}
              value={checkOut}
              onChange={e => setCheckOut(e.target.value)}
              className="w-full outline-none text-sm min-w-0" required />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase">
            Guests
          </label>
          <div className="flex items-center gap-2 mt-3">
            <Users className="text-[#c49a55]" size={20} />
            <select value={guests}
              onChange={e => setGuests(e.target.value)}
              className="w-full outline-none text-sm bg-transparent">
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5+ Guests</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <button type="submit"
            className="flex-1 bg-[#c49a55] text-white rounded-xl py-4 font-bold hover:bg-[#172b3a] transition flex items-center justify-center gap-2">
            <Search size={19} /> Search
          </button>

          <button type="button" onClick={resetSearch}
            className="px-3 rounded-xl border border-gray-200 hover:bg-gray-100 text-sm">
            Reset
          </button>
        </div>
      </form>
    </section>
  )
}
