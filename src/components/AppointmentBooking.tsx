import React from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, User } from 'lucide-react';

export default function AppointmentBooking() {
  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

  const times = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  return (
    <div className="glass-dark p-8 md:p-12 rounded-[40px] shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-snow mb-4">Book Your Private Consultation</h2>
            <p className="text-snow/60 text-lg leading-relaxed">
              Schedule a 45-minute strategic session with our lead immigration consultant. We'll review your eligibility score and map out your global transition.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 text-snow/80">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                <Clock size={20} />
              </div>
              <span>45 Minutes Session</span>
            </div>
            <div className="flex items-center gap-4 text-snow/80">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                <User size={20} />
              </div>
              <span>Lead Consultant: Dr. Evans K.</span>
            </div>
          </div>
        </div>

        {/* Right: Calendar Mockup */}
        <div className="space-y-6">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-snow font-bold">Select Date</h4>
              <span className="text-gold text-sm">February 2026</span>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center mb-6">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                <span key={d} className="text-snow/30 text-xs font-bold">{d}</span>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day.toString())}
                  className={`p-2 rounded-lg text-sm transition-all ${
                    selectedDate === day.toString() 
                    ? 'bg-gold text-midnight font-bold' 
                    : 'text-snow/60 hover:bg-white/10'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            <h4 className="text-snow font-bold mb-4">Available Times</h4>
            <div className="flex flex-wrap gap-2">
              {times.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`px-4 py-2 rounded-lg text-xs transition-all ${
                    selectedTime === time 
                    ? 'bg-gold text-midnight font-bold' 
                    : 'bg-white/5 text-snow/60 border border-white/10 hover:border-gold'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <button className="w-full bg-gold text-midnight py-4 rounded-xl font-bold hover:bg-gold/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed" disabled={!selectedDate || !selectedTime}>
            Confirm Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
