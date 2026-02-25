import React from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { CheckCircle2, MapPin, Briefcase, GraduationCap } from 'lucide-react';

const countryData: Record<string, any> = {
  australia: {
    name: "Australia",
    headline: "The Land of Infinite Horizon",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=1200",
    highlights: ["Points-based PR system", "High minimum wage", "World-class healthcare"],
    pathways: ["Skilled Independent Visa (189)", "Skilled Nominated Visa (190)", "Student Visa (500)"]
  },
  denmark: {
    name: "Denmark",
    headline: "The Pinnacle of Quality Living",
    image: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&q=80&w=1200",
    highlights: ["Work-life balance focus", "Free education for PR holders", "Innovative tech sector"],
    pathways: ["Positive List for Skilled Work", "Pay Limit Scheme", "Higher Education Pathway"]
  },
  norway: {
    name: "Norway",
    headline: "Nature Meets Modern Prosperity",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200",
    highlights: ["Sovereign wealth security", "Stunning natural beauty", "Strong oil & tech economy"],
    pathways: ["Skilled Worker Permit", "Job Seeker Visa", "Family Reunification"]
  },
  sweden: {
    name: "Sweden",
    headline: "Innovation and Sustainability",
    image: "https://images.unsplash.com/photo-1509339022327-1e1e25360a41?auto=format&fit=crop&q=80&w=1200",
    highlights: ["Global startup hub", "Parental leave benefits", "Clean energy leader"],
    pathways: ["Work Permit", "EU Blue Card", "Research & Study Visas"]
  }
};

export default function CountryDetail() {
  const { id } = useParams();
  const data = countryData[id || 'australia'];

  if (!data) return <div>Country not found</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-0"
    >
      <div className="relative h-[60vh] overflow-hidden">
        <img src={data.image} alt={data.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-midnight/60 flex items-center justify-center p-6">
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">{data.name}</h1>
            <p className="text-gold text-xl md:text-2xl font-serif italic">{data.headline}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-24 px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-4xl font-bold mb-8">Why Relocate to {data.name}?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.highlights.map((h: string) => (
                <div key={h} className="p-6 bg-white rounded-2xl shadow-sm border border-black/5 flex flex-col gap-4">
                  <CheckCircle2 className="text-gold" />
                  <span className="font-bold">{h}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-4xl font-bold mb-8">Primary Pathways</h2>
            <div className="space-y-4">
              {data.pathways.map((p: string) => (
                <div key={p} className="p-8 bg-midnight text-snow rounded-3xl flex items-center justify-between group hover:bg-gold hover:text-midnight transition-all cursor-default">
                  <span className="text-xl font-bold">{p}</span>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-midnight/20">
                    <Briefcase size={20} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="glass-dark p-8 rounded-[32px] text-snow">
            <h3 className="text-2xl font-bold mb-6 text-gold">Quick Assessment</h3>
            <p className="text-snow/60 mb-8">Find out if you qualify for {data.name} in less than 2 minutes.</p>
            <button className="w-full bg-gold text-midnight py-4 rounded-xl font-bold hover:bg-gold/90 transition-all">
              Start Assessment
            </button>
          </div>

          <div className="p-8 border border-black/10 rounded-[32px] space-y-6">
            <h3 className="text-xl font-bold">Key Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-midnight/40">Processing Time</span>
                <span className="font-bold">4-8 Months</span>
              </div>
              <div className="flex justify-between">
                <span className="text-midnight/40">Success Rate</span>
                <span className="font-bold text-emerald-600">92%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-midnight/40">Language Req.</span>
                <span className="font-bold">IELTS/PTE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
