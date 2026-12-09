import { Link } from "react-router-dom";
import { Hotel } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#22231d] px-5 py-14 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Hotel className="text-[#d7b477]" />
            <span className="font-display text-2xl font-bold">StayEase.</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
            Discover beautiful places and make every journey memorable.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Explore</h3>
          <div className="flex flex-col gap-3 text-sm text-white/60">
            <Link to="/" className="hover:text-[#d7b477]">Home</Link>
            <Link to="/explore" className="hover:text-[#d7b477]">Explore stays</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Account</h3>
          <div className="flex flex-col gap-3 text-sm text-white/60">
            <Link to="/login" className="hover:text-[#d7b477]">Log in</Link>
            <Link to="/register" className="hover:text-[#d7b477]">Create account</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Follow us</h3>
          <div className="flex gap-3">
            {[FaInstagram, FaFacebook, FaTwitter].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social media"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#a77b3e]"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} StayEase. All rights reserved.
      </div>
    </footer>
  );
}