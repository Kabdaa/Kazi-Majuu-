import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import Home from './pages/Home';
import About from './pages/About';
import SuccessStories from './pages/SuccessStories';
import CountryDetail from './pages/CountryDetail';
import EligibilityCalculator from './components/EligibilityCalculator';
import AppointmentBooking from './components/AppointmentBooking';
import CountryMatrix from './components/CountryMatrix';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/countries" element={<div className="pt-32"><CountryMatrix /></div>} />
            <Route path="/countries/:id" element={<CountryDetail />} />
            <Route path="/calculator" element={<div className="pt-32"><EligibilityCalculator /></div>} />
            <Route path="/consultation" element={<div className="pt-32 pb-24 px-6 max-w-7xl mx-auto"><AppointmentBooking /></div>} />
            <Route path="/services" element={
              <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto text-center">
                <h1 className="text-5xl font-bold mb-8">Our Premium <span className="text-gold italic">Services</span></h1>
                <p className="text-xl text-midnight/60 mb-12">Comprehensive legal and logistical support for your global transition.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  {[
                    "Skilled Migration Visas",
                    "Student Visa Strategy",
                    "Family Reunification",
                    "Business & Investor Visas",
                    "Post-Arrival Concierge",
                    "Career & Resume Strategy"
                  ].map(s => (
                    <div key={s} className="p-8 bg-white rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-all">
                      <h3 className="text-xl font-bold mb-2">{s}</h3>
                      <p className="text-midnight/40">Tailored solutions for high-value Kenyan professionals.</p>
                    </div>
                  ))}
                </div>
              </div>
            } />
            <Route path="/contact" element={
              <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
                <h1 className="text-5xl font-bold mb-8">Get in <span className="text-gold italic">Touch</span></h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  <div className="space-y-8">
                    <p className="text-xl text-midnight/60">Our consultants are ready to assist you with your global relocation strategy.</p>
                    <div className="space-y-4">
                      <p className="font-bold">Nairobi Office</p>
                      <p className="text-midnight/60">Westlands Business Park, 4th Floor<br />Nairobi, Kenya</p>
                      <p className="text-gold font-bold">+254 115 170 841</p>
                    </div>
                  </div>
                  <form className="space-y-4">
                    <input type="text" placeholder="Full Name" className="w-full p-4 rounded-xl border border-black/10 focus:border-gold outline-none" />
                    <input type="email" placeholder="Email Address" className="w-full p-4 rounded-xl border border-black/10 focus:border-gold outline-none" />
                    <textarea placeholder="How can we help?" rows={4} className="w-full p-4 rounded-xl border border-black/10 focus:border-gold outline-none"></textarea>
                    <button className="w-full bg-midnight text-snow py-4 rounded-xl font-bold hover:bg-midnight/90 transition-all">Send Message</button>
                  </form>
                </div>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
        <WhatsAppWidget />
      </div>
    </Router>
  );
}
