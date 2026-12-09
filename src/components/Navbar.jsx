import { Link, NavLink } from "react-router-dom";
import { Menu, X, Hotel } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `transition hover:text-[#a77b3e] ${
      isActive ? "text-[#a77b3e]" : "text-[#55534e]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#eae6de] bg-[#faf9f6]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29291f] text-[#e5c58e]">
            <Hotel size={21} />
          </span>
          <span className="font-display text-2xl font-bold tracking-tight">
            StayEase<span className="text-[#b48b51]">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium md:flex">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/explore" className={linkClass}>Explore stays</NavLink>
          <a href="/#why-us" className="text-[#55534e] transition hover:text-[#a77b3e]">
            Why StayEase
          </a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="px-4 py-2.5 text-sm font-semibold transition hover:text-[#a77b3e]"
          >
            Log in
          </Link>
          <Link
            to="/explore"
            className="rounded-full bg-[#29291f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a77b3e]"
          >
            Find a stay
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#eae6de] bg-[#faf9f6] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5 text-sm font-medium">
            <Link onClick={() => setMenuOpen(false)} to="/">Home</Link>
            <Link onClick={() => setMenuOpen(false)} to="/explore">Explore stays</Link>
            <Link onClick={() => setMenuOpen(false)} to="/login">Log in</Link>
            <Link
              onClick={() => setMenuOpen(false)}
              to="/explore"
              className="rounded-full bg-[#29291f] px-5 py-3 text-center text-white"
            >
              Find a stay
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}