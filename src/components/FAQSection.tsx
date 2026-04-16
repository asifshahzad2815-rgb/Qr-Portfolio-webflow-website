import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Star } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const faqs = [
  {
    question: "Why Webflow?",
    answer: "Webflow offers unparalleled creative freedom while maintaining standard-compliant code and high speeds."
  },
  {
    question: "Development Timeline?",
    answer: "Typical high-end projects range from 3-5 weeks from discovery to final grade launch."
  },
  {
    question: "Responsive Design?",
    answer: "All sites are pixel-perfect on mobile, tablet, and ultra-wide desktops as standard."
  },
  {
    question: "Maintenance?",
    answer: "Post-launch support is included for 30 days to ensure everything runs smooth."
  }
];

export default function FAQSection() {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <motion.div
      id="faq"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="h-full bg-card rounded-2xl border border-border p-8 flex flex-col hover:border-gold transition-colors duration-300"
    >
      <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
        <Star size={16} className="text-gold" fill="currentColor" />
        Questions
      </h2>
      <div className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-border last:border-none py-4 cursor-pointer group"
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          >
            <div className="flex justify-between items-center transition-all duration-300 group-hover:translate-x-2">
              <div className="flex items-center gap-4">
                <button 
                  className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold transition-all duration-300",
                    activeIndex === index ? "bg-gold text-black" : "bg-zinc-800 text-gold border border-gold/30"
                  )}
                >
                  FA
                </button>
                <span className={cn(
                  "text-[15px] font-semibold transition-colors duration-300",
                  activeIndex === index ? "text-gold" : "text-ink group-hover:text-gold"
                )}>
                  {faq.question}
                </span>
              </div>
              <Plus 
                size={16} 
                className={cn(
                  "transition-transform duration-300 text-muted group-hover:text-gold",
                  activeIndex === index ? "rotate-45 text-gold" : ""
                )} 
              />
            </div>
            
            <motion.div
              initial={false}
              animate={{ 
                height: (hoverIndex === index || activeIndex === index) ? 'auto' : 0,
                opacity: (hoverIndex === index || activeIndex === index) ? 1 : 0,
                marginTop: (hoverIndex === index || activeIndex === index) ? 8 : 0
              }}
              className="overflow-hidden text-[13px] text-muted leading-relaxed"
            >
              <div className="pl-14 pr-4 pb-2">
                <p className="mb-4">{faq.answer}</p>
                <button className="px-4 py-2 bg-gold text-black text-[11px] font-bold rounded-lg hover:bg-white transition-colors flex items-center gap-2">
                  GO <span className="text-[14px]">→</span>
                </button>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
