import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const countries = [
  {
    name: 'Australia',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=800',
    description: 'The land of opportunity with a robust points-based migration system.',
    color: 'hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]'
  },
  {
    name: 'Denmark',
    image: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&q=80&w=800',
    description: 'Experience the highest quality of life and innovative work culture.',
    color: 'hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]'
  },
  {
    name: 'Norway',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800',
    description: 'Stunning landscapes paired with world-class social security.',
    color: 'hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]'
  },
  {
    name: 'Sweden',
    image: 'https://images.unsplash.com/photo-1509339022327-1e1e25360a41?auto=format&fit=crop&q=80&w=800',
    description: 'A hub for tech innovation and sustainable living.',
    color: 'hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]'
  }
];

export default function CountryMatrix() {
  return (
    <section className="py-24 px-6 bg-snow">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Destination</h2>
          <p className="text-midnight/60 max-w-2xl mx-auto text-lg">
            We specialize in four of the world's most stable and prosperous nations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ${country.color}`}
            >
              <img
                src={country.image}
                alt={country.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-bold text-white mb-2">{country.name}</h3>
                <p className="text-snow/70 mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {country.description}
                </p>
                <Link
                  to={`/countries/${country.name.toLowerCase()}`}
                  className="flex items-center gap-2 text-gold font-bold transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100"
                >
                  Check Eligibility <ArrowUpRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
