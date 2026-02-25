import { motion } from 'motion/react';

const steps = [
  {
    title: "Initial Assessment",
    description: "A comprehensive review of your profile, education, and professional background to determine the best pathway.",
    icon: "01"
  },
  {
    title: "Strategic Planning",
    description: "Developing a tailored roadmap, including document preparation and language proficiency requirements.",
    icon: "02"
  },
  {
    title: "Visa Application",
    description: "Expert handling of your application process, ensuring all legal requirements and deadlines are met.",
    icon: "03"
  },
  {
    title: "Pre-Departure Briefing",
    description: "Preparing you for the cultural and logistical shift, from housing to banking in your new home.",
    icon: "04"
  },
  {
    title: "Post-Arrival Orientation",
    description: "Ongoing support as you settle in, helping you navigate the first few months of your new life.",
    icon: "05"
  }
];

export default function Roadmap() {
  return (
    <section className="py-24 px-6 bg-midnight text-snow relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -mr-48 -mt-48" />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">The 5-Step Roadmap</h2>
          <p className="text-snow/60 text-lg">Your journey from Nairobi to the world, simplified.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gold/20 hidden md:block" />

          <div className="space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex flex-col md:flex-row gap-8 md:gap-16 items-start"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold flex items-center justify-center text-midnight font-bold text-2xl z-10 shrink-0 shadow-[0_0_20px_rgba(197,160,89,0.3)]">
                  {step.icon}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-3 text-gold">{step.title}</h3>
                  <p className="text-snow/70 text-lg leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
