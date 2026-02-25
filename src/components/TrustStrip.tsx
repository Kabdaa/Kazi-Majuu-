import React from 'react';

const partners = [
  "MARA Registered", "IATA Accredited", "British Council", "IDP Education", 
  "Schengen Visa Info", "Australian Home Affairs", "Swedish Migration Agency",
  "Danish Immigration Service", "Norwegian Directorate of Immigration"
];

export default function TrustStrip() {
  return (
    <div className="bg-midnight py-12 overflow-hidden border-y border-white/10">
      <div className="animate-marquee whitespace-nowrap flex items-center gap-16">
        {[...partners, ...partners].map((partner, index) => (
          <span 
            key={index} 
            className="text-snow/30 text-2xl font-serif font-bold tracking-widest uppercase grayscale opacity-50 hover:opacity-100 hover:text-gold transition-all cursor-default"
          >
            {partner}
          </span>
        ))}
      </div>
    </div>
  );
}
