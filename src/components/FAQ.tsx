import { useState } from 'react';
import { FAQ_ITEMS } from '../data';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq1'); // Default open first item

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white border-b border-nude-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-nude-400 font-medium">FAQ Guide</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-nude-950 mt-2">
            Common Bridal Doubts
          </h2>
          <p className="text-sm text-nude-800 font-light mt-4">
            Essential clarifications regarding luxury makeup schedules, trials, and locations.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id} 
                className="border-b border-nude-100 pb-4 last:border-b-0"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex justify-between items-center text-left py-3.5 focus:outline-none group"
                >
                  <span className="font-serif text-lg sm:text-xl text-nude-950 font-medium group-hover:text-goldAccent transition-colors flex items-center gap-2.5">
                    <HelpCircle className="w-5 h-5 text-nude-300 shrink-0 group-hover:text-goldAccent transition-colors" />
                    {faq.question}
                  </span>
                  <span className="text-nude-400 group-hover:text-goldAccent transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="text-xs sm:text-sm text-nude-800 font-light leading-relaxed pl-8">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
