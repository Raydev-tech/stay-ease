import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import HotelDetails from "./pages/HotelDetails";
import MyBookings from "./pages/MyBookings";

function Placeholder({ title }) {
  return (
    <main className="min-h-[60vh] px-5 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold">{title}</h1>
      <p className="mt-3 text-sm text-[#858178]">
        This page is coming in the next development stage.
      </p>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/login" element={<Placeholder title="Welcome back" />} />
        <Route path="/register" element={<Placeholder title="Create your account" />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}