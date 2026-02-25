import { Globe, Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-midnight text-snow pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
                <Globe className="text-midnight w-6 h-6" />
              </div>
              <span className="text-snow font-serif text-2xl font-bold tracking-tight">KAZI MAJUU</span>
            </Link>
            <p className="text-snow/50 leading-relaxed">
              Kenya's premier immigration consultancy for high-value professionals and elite students.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-midnight transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-midnight transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-midnight transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4 text-snow/60">
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/success-stories" className="hover:text-gold transition-colors">Success Stories</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-sm">Destinations</h4>
            <ul className="space-y-4 text-snow/60">
              <li><Link to="/countries/australia" className="hover:text-gold transition-colors">Australia</Link></li>
              <li><Link to="/countries/denmark" className="hover:text-gold transition-colors">Denmark</Link></li>
              <li><Link to="/countries/norway" className="hover:text-gold transition-colors">Norway</Link></li>
              <li><Link to="/countries/sweden" className="hover:text-gold transition-colors">Sweden</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-bold mb-8 uppercase tracking-widest text-sm">Contact Us</h4>
            <ul className="space-y-4 text-snow/60">
              <li className="flex items-center gap-3"><Phone size={18} className="text-gold" /> +254 115 170 841</li>
              <li className="flex items-center gap-3"><Mail size={18} className="text-gold" /> kazimajuu@gmail.com</li>
              <li className="flex items-start gap-3"><MapPin size={18} className="text-gold mt-1" /> Westlands Business Park,<br />Nairobi, Kenya</li>
            </ul>
          </div>

          {/* IATA Feed Widget */}
          <div className="glass p-6 rounded-2xl border-white/5">
            <h4 className="text-gold font-bold mb-4 uppercase tracking-widest text-xs">Live Travel Feed</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-snow/40">AU Visa Processing</span>
                <span className="text-emerald-400 font-mono">14 Days</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-snow/40">SE Student Intake</span>
                <span className="text-gold font-mono">Open</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-snow/40">DK Green Card</span>
                <span className="text-emerald-400 font-mono">Active</span>
              </div>
              <div className="pt-4 border-t border-white/10">
                <p className="text-[10px] text-snow/30 italic">
                  * Live data provided by IATA/Timatic
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-snow/30">
          <p>© 2026 Kazi Majuu Immigration Consultancy. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
