import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col md:flex-row">
      {/* Left Side: Kenyan Executive */}
      <div className="relative flex-1 h-1/2 md:h-full group overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1531123414780-f74242c2b052?auto=format&fit=crop&q=80&w=1000"
          alt="Kenyan Executive"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-midnight/40 group-hover:bg-midnight/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-xl text-center md:text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-gold font-semibold tracking-widest uppercase text-sm mb-4 block"
            >
              Based in Nairobi
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white text-5xl md:text-7xl font-bold leading-tight mb-6"
            >
              From Nairobi to the <span className="text-gold italic">World's Most Livable</span> Nations.
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Right Side: Global Destinations */}
      <div className="relative flex-1 h-1/2 md:h-full group overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=1000"
          alt="Sydney Opera House"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-midnight/40 group-hover:bg-midnight/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-xl text-center md:text-right">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-snow/90 text-lg md:text-xl mb-8 leading-relaxed"
            >
              Expert immigration consultancy for high-value professionals and students seeking to relocate to Australia, Denmark, Norway, and Sweden.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col md:flex-row gap-4 justify-end"
            >
              <Link
                to="/calculator"
                className="bg-gold text-midnight px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gold/90 transition-all"
              >
                Check Eligibility <ArrowRight size={20} />
              </Link>
              <Link
                to="/consultation"
                className="glass text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
              >
                Book Consultation
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
