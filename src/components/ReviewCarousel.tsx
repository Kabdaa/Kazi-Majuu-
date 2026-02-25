import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "David Omondi",
    age: 34,
    role: "Principal Solutions Architect, Sydney",
    salary: "AUD 215,000",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=400",
    text: "Kazi Majuu transformed my dream into reality. Their transparency and attention to detail during the Australian PR process was unmatched. I now lead a global team in Sydney.",
    rating: 5
  },
  {
    name: "Sarah Wanjiku",
    age: 26,
    role: "Renewable Energy Consultant, Stockholm",
    salary: "SEK 68,000 / mo",
    image: "https://images.unsplash.com/photo-1531123414780-f74242c2b052?auto=format&fit=crop&q=80&w=400",
    text: "The guidance I received for my Swedish student visa was exceptional. They handled everything from university applications to housing. I'm now helping Sweden transition to green energy.",
    rating: 5
  },
  {
    name: "Dr. James Kamau",
    age: 42,
    role: "Senior Consultant Surgeon, Copenhagen",
    salary: "DKK 95,000 / mo",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    text: "Relocating a family is stressful, but Kazi Majuu made it feel seamless. Their post-arrival support in Copenhagen was a lifesaver. My practice here is thriving.",
    rating: 5
  }
];

export default function ReviewCarousel() {
  return (
    <section className="py-24 px-6 bg-snow overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Voices of Success</h2>
            <p className="text-midnight/60 text-lg">Real stories from Kenyans who have successfully relocated with our help.</p>
          </div>
          <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border border-black/5">
            <div className="flex text-gold">
              {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span className="font-bold">4.9/5</span>
            <span className="text-midnight/40 text-sm">on TrustIndex</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[32px] shadow-xl border border-black/5 relative group hover:-translate-y-2 transition-all duration-500"
            >
              <Quote className="text-gold/20 absolute top-8 right-8 w-12 h-12" />
              <div className="flex text-gold mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-midnight/80 text-lg leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold/20">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-midnight">{review.name}, {review.age}</h4>
                  <p className="text-gold text-xs font-bold uppercase tracking-wider mb-1">{review.role}</p>
                  <p className="text-midnight/40 text-xs font-medium">Salary: {review.salary}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
