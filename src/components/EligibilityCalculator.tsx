import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    id: 'personal',
    title: 'Personal Details',
    fields: [
      { name: 'age', label: 'What is your age?', type: 'number', placeholder: 'e.g. 28' },
      { name: 'nationality', label: 'Nationality', type: 'text', placeholder: 'Kenyan' }
    ]
  },
  {
    id: 'education',
    title: 'Education',
    fields: [
      { name: 'degree', label: 'Highest Qualification', type: 'select', options: ['PhD', 'Masters', 'Bachelors', 'Diploma', 'Secondary'] },
      { name: 'field', label: 'Field of Study', type: 'text', placeholder: 'e.g. Engineering' }
    ]
  },
  {
    id: 'experience',
    title: 'Professional Experience',
    fields: [
      { name: 'years', label: 'Years of Experience', type: 'number', placeholder: 'e.g. 5' },
      { name: 'role', label: 'Current Job Title', type: 'text', placeholder: 'e.g. Software Developer' }
    ]
  }
];

export default function EligibilityCalculator() {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [formData, setFormData] = React.useState<Record<string, any>>({});
  const [isCalculating, setIsCalculating] = React.useState(false);
  const [score, setScore] = React.useState<number | null>(null);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateScore();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateScore = () => {
    setIsCalculating(true);
    // Simulate calculation
    setTimeout(() => {
      const randomScore = Math.floor(Math.random() * 30) + 70; // 70-100
      setScore(randomScore);
      setIsCalculating(false);
    }, 2000);
  };

  return (
    <section className="py-24 px-6 bg-snow">
      <div className="max-w-3xl mx-auto">
        <div className="glass-dark p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
          
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-snow mb-2">Visa Eligibility Calculator</h2>
            <p className="text-snow/60">Get a preliminary success score in 2 minutes.</p>
          </div>

          {!score && !isCalculating && (
            <div>
              <div className="flex gap-2 mb-8">
                {steps.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-1 flex-1 rounded-full transition-all duration-500 ${idx <= currentStep ? 'bg-gold' : 'bg-snow/10'}`} 
                  />
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-gold mb-6">{steps[currentStep].title}</h3>
                  {steps[currentStep].fields.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <label className="text-snow/80 text-sm font-medium">{field.label}</label>
                      {field.type === 'select' ? (
                        <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-snow focus:outline-none focus:border-gold transition-colors">
                          {field.options?.map(opt => <option key={opt} value={opt} className="bg-midnight">{opt}</option>)}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-snow placeholder:text-snow/20 focus:outline-none focus:border-gold transition-colors"
                        />
                      )}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-between mt-12">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2 text-snow/60 hover:text-snow disabled:opacity-0 transition-all"
                >
                  <ChevronLeft size={20} /> Back
                </button>
                <button
                  onClick={handleNext}
                  className="bg-gold text-midnight px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-gold/90 transition-all"
                >
                  {currentStep === steps.length - 1 ? 'Calculate Score' : 'Next Step'} <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}

          {isCalculating && (
            <div className="py-20 text-center space-y-6">
              <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-snow text-xl font-serif italic">Analyzing your profile against global standards...</p>
            </div>
          )}

          {score && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-32 h-32 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                <span className="text-5xl font-bold text-gold">{score}%</span>
                <div className="absolute inset-0 border-4 border-gold rounded-full animate-pulse" />
              </div>
              <h3 className="text-3xl font-bold text-snow mb-4">Preliminary Success Score</h3>
              <p className="text-snow/60 mb-8 max-w-md mx-auto">
                Based on your inputs, you have a high probability of success for Australia and Sweden.
              </p>
              <button 
                onClick={() => setScore(null)}
                className="text-gold underline underline-offset-8 font-medium hover:text-gold/80"
              >
                Start New Assessment
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
