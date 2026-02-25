import React from 'react';
import Hero from '../components/Hero';
import TrustStrip from '../components/TrustStrip';
import CountryMatrix from '../components/CountryMatrix';
import Roadmap from '../components/Roadmap';
import EligibilityCalculator from '../components/EligibilityCalculator';
import ReviewCarousel from '../components/ReviewCarousel';
import AppointmentBooking from '../components/AppointmentBooking';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-0"
    >
      <Hero />
      <TrustStrip />
      <CountryMatrix />
      <Roadmap />
      <EligibilityCalculator />
      <ReviewCarousel />
      <section className="py-24 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto">
          <AppointmentBooking />
        </div>
      </section>
    </motion.div>
  );
}
