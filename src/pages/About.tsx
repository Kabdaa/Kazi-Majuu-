import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-32 pb-24 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-8">Authority in <span className="text-gold italic">Global Mobility</span>.</h1>
        <div className="space-y-8 text-lg text-midnight/70 leading-relaxed">
          <p>
            Founded in Nairobi, Kazi Majuu was born from a vision to bridge the gap between Kenyan talent and global opportunities. We are not just a consultancy; we are your strategic partners in international relocation.
          </p>
          <p>
            Our team consists of registered migration agents, legal experts, and career strategists who understand the nuances of the Australian and Scandinavian immigration systems. We pride ourselves on a high success rate and a commitment to absolute transparency.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12">
            <div>
              <h3 className="text-4xl font-bold text-gold mb-2">10+</h3>
              <p className="text-sm font-bold uppercase tracking-widest">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-gold mb-2">500+</h3>
              <p className="text-sm font-bold uppercase tracking-widest">Successful Moves</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-gold mb-2">98%</h3>
              <p className="text-sm font-bold uppercase tracking-widest">Visa Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
