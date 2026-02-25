import React from 'react';
import { motion } from 'motion/react';
import { Quote, MapPin, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';

const stories = [
  {
    name: "David Omondi",
    age: 34,
    originalStatus: "Senior Software Engineer (Nairobi)",
    currentJob: "Principal Solutions Architect",
    salary: "AUD 215,000 + Bonus",
    destination: "Australia",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=400",
    narrative: "Transitioning from Nairobi's tech scene to Sydney's global market was a daunting prospect. Kazi Majuu's strategic roadmap for the 189 Skilled Independent Visa was flawless. Today, I lead a development team in Barangaroo, enjoying a lifestyle I once only dreamed of.",
    type: "Professional"
  },
  {
    name: "Sarah Wanjiku",
    age: 26,
    originalStatus: "Graduate Student (JUJA)",
    currentJob: "Renewable Energy Consultant",
    salary: "SEK 68,000 / Month",
    destination: "Sweden",
    image: "https://images.unsplash.com/photo-1531123414780-f74242c2b052?auto=format&fit=crop&q=80&w=400",
    narrative: "Pursuing my Master's in Sustainable Energy at KTH was my goal. Kazi Majuu didn't just help with the visa; they guided me through the Swedish university application system and helped me secure student housing in Stockholm before I even landed.",
    type: "Student"
  },
  {
    name: "Dr. James Kamau",
    age: 42,
    originalStatus: "Medical Practitioner (Nairobi)",
    currentJob: "Senior Consultant Surgeon",
    salary: "DKK 95,000 / Month",
    destination: "Denmark",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    narrative: "Relocating a family of four requires more than just paperwork; it requires empathy. The team at Kazi Majuu handled our Danish residency permits with such care, ensuring my children were enrolled in international schools in Copenhagen seamlessly.",
    type: "Professional"
  },
  {
    name: "Beatrice Njeri",
    age: 31,
    originalStatus: "Civil Engineer (Mombasa)",
    currentJob: "Lead Structural Engineer",
    salary: "NOK 1,150,000 / Year",
    destination: "Norway",
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=400",
    narrative: "Norway's infrastructure sector is world-class. Kazi Majuu identified a specific skilled worker pathway that matched my experience in Nairobi perfectly. I am now contributing to major tunnel projects in Oslo, living in a society that truly values work-life balance.",
    type: "Professional"
  },
  {
    name: "Kevin Kipchoge",
    age: 29,
    originalStatus: "Data Analyst (Nairobi)",
    currentJob: "Senior Quant Analyst",
    salary: "AUD 195,000 + Super",
    destination: "Australia",
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=400",
    narrative: "The points-based system for Australia can be confusing. Kazi Majuu's assessment was honest and precise. They helped me maximize my points through professional year recognition. I'm now settled in Melbourne, working for a top-tier fintech firm.",
    type: "Professional"
  },
  {
    name: "Mary Atieno",
    age: 33,
    originalStatus: "Registered Nurse (Kisumu)",
    currentJob: "ICU Nurse Manager",
    salary: "SEK 72,000 / Month",
    destination: "Sweden",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400",
    narrative: "Integrating into the Swedish healthcare system required language proficiency and credential validation. Kazi Majuu provided the resources for Swedish language prep and handled the complex documentation for the National Board of Health and Welfare.",
    type: "Professional"
  },
  {
    name: "Samuel Mwangi",
    age: 27,
    originalStatus: "Architecture Student (Nairobi)",
    currentJob: "Urban Design Lead",
    salary: "DKK 62,000 / Month",
    destination: "Denmark",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=400",
    narrative: "Studying architecture in Aarhus has been transformative. Kazi Majuu's expertise in Danish student visas and their understanding of the local culture helped me adjust quickly. Their pre-departure briefing was incredibly detailed and helpful.",
    type: "Student"
  },
  {
    name: "Faith Chepngetich",
    age: 30,
    originalStatus: "Environmental Scientist (Eldoret)",
    currentJob: "Marine Sustainability Director",
    salary: "NOK 980,000 / Year",
    destination: "Norway",
    image: "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?auto=format&fit=crop&q=80&w=400",
    narrative: "My passion for arctic sustainability led me to Tromsø. Kazi Majuu navigated the specific research visa requirements with ease. They understood the niche nature of my field and presented my case to the Norwegian authorities effectively.",
    type: "Professional"
  },
  {
    name: "Peter Maina",
    age: 35,
    originalStatus: "Financial Auditor (Nairobi)",
    currentJob: "Senior Audit Director",
    salary: "AUD 230,000 / Year",
    destination: "Australia",
    image: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400",
    narrative: "Moving to Brisbane to join a Big Four firm was a major career step. Kazi Majuu's corporate relocation services were seamless. They coordinated with my new employer and handled all the visa logistics, allowing me to focus on my new role.",
    type: "Professional"
  },
  {
    name: "Alice Muthoni",
    age: 32,
    originalStatus: "Biotech Researcher (Nairobi)",
    currentJob: "Senior Bioinformatics Scientist",
    salary: "SEK 75,000 / Month",
    destination: "Sweden",
    image: "https://images.unsplash.com/photo-1520155707334-75b3df3f3f7d?auto=format&fit=crop&q=80&w=400",
    narrative: "Lund is a global hub for life sciences. Kazi Majuu helped me secure a research permit that allowed me to bring my specialized skills to a leading biotech startup. Their knowledge of the Swedish innovation ecosystem is truly impressive.",
    type: "Professional"
  },
  {
    name: "John Githinji",
    age: 38,
    originalStatus: "Mechanical Engineer (Nairobi)",
    currentJob: "Renewable Systems Engineer",
    salary: "DKK 78,000 / Month",
    destination: "Denmark",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    narrative: "Denmark's wind energy sector is booming. Kazi Majuu identified the Positive List pathway for me, which expedited my work permit. I'm now working in Billund, contributing to a greener future while enjoying a high standard of living.",
    type: "Professional"
  },
  {
    name: "Catherine Odhiambo",
    age: 36,
    originalStatus: "Public Health Specialist (Nairobi)",
    currentJob: "Health Policy Advisor",
    salary: "NOK 1,050,000 / Year",
    destination: "Norway",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
    narrative: "Working with international NGOs in Oslo was my career goal. Kazi Majuu's guidance on the Norwegian labor market and their assistance with the visa process were invaluable. They are truly experts in global mobility.",
    type: "Professional"
  },
  {
    name: "Moses Kibet",
    age: 28,
    originalStatus: "PhD Candidate (Nairobi)",
    currentJob: "Senior Agritech Researcher",
    salary: "AUD 165,000 / Year",
    destination: "Australia",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    narrative: "Researching agricultural tech at the University of Queensland required a specific research visa. Kazi Majuu's attention to detail ensured my application was perfect. I'm now halfway through my PhD, enjoying the vibrant academic community in Brisbane.",
    type: "Student"
  },
  {
    name: "Grace Wambui",
    age: 29,
    originalStatus: "UX Designer (Nairobi)",
    currentJob: "Senior Product Designer",
    salary: "SEK 82,000 / Month",
    destination: "Sweden",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    narrative: "Stockholm's design scene is incredibly inspiring. Kazi Majuu helped me navigate the work permit process for a global design agency. Their support didn't stop at the visa; they gave me great advice on finding an apartment and settling in.",
    type: "Professional"
  },
  {
    name: "Daniel Korir",
    age: 37,
    originalStatus: "Logistics Manager (Nairobi)",
    currentJob: "Global Supply Chain Director",
    salary: "DKK 88,000 / Month",
    destination: "Denmark",
    image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=400",
    narrative: "Managing supply chains for a global shipping giant in Copenhagen is a dream come true. Kazi Majuu's expertise in the Danish corporate sector and their efficient handling of my visa application were key to my successful relocation.",
    type: "Professional"
  }
];

export default function SuccessStories() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-32 pb-24 px-6 bg-snow"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            Client Success Stories
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Real Journeys, <span className="text-gold italic">Global Success</span>.</h1>
          <p className="text-midnight/60 text-xl max-w-3xl mx-auto leading-relaxed">
            Discover how we've helped Kenyan professionals and students navigate the complexities of international relocation to build new lives in the world's most livable nations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (index % 3) * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-[40px] overflow-hidden shadow-xl border border-black/5 flex flex-col hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 right-6 glass px-4 py-2 rounded-full text-white text-xs font-bold tracking-widest uppercase">
                  {story.destination}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-midnight to-transparent">
                  <div className="flex items-center gap-2 text-gold">
                    {story.type === "Student" ? <GraduationCap size={16} /> : <Briefcase size={16} />}
                    <span className="text-xs font-bold uppercase tracking-wider">{story.currentJob}</span>
                  </div>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-2xl font-bold text-midnight">{story.name}, {story.age}</h3>
                  <Quote className="text-gold/20 w-8 h-8" />
                </div>
                
                <div className="mb-6 space-y-1">
                  <p className="text-xs font-bold text-gold uppercase tracking-widest">{story.currentJob}</p>
                  <p className="text-sm font-medium text-midnight/40">{story.originalStatus}</p>
                  <div className="inline-block bg-gold/10 px-3 py-1 rounded-lg mt-2">
                    <span className="text-xs font-bold text-gold">Salary: {story.salary}</span>
                  </div>
                </div>

                <p className="text-midnight/70 leading-relaxed mb-8 flex-grow italic">
                  "{story.narrative}"
                </p>

                <div className="pt-6 border-t border-black/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-midnight/40 text-sm">
                    <MapPin size={14} className="text-gold" />
                    <span>Now in {story.destination}</span>
                  </div>
                  <button className="text-gold font-bold text-sm flex items-center gap-2 group/btn">
                    View Case Study <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 glass-dark p-12 rounded-[40px] text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-6">Ready to Write Your Own Success Story?</h2>
          <p className="text-snow/60 text-lg mb-10 max-w-2xl mx-auto">
            Join the hundreds of Kenyans who have successfully relocated with Kazi Majuu. Your global future starts with a single step.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-gold text-midnight px-10 py-4 rounded-full font-bold hover:bg-gold/90 transition-all">
              Book Your Consultation
            </button>
            <button className="glass text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
              Check Eligibility
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
