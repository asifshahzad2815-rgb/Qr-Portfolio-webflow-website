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
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          >
            <div className={cn(
              "flex justify-between items-center transition-all duration-500",
              activeIndex === index ? "translate-x-4 text-gold" : "group-hover:translate-x-2"
            )}>
              <div className="flex items-center gap-4">
                <button 
                  className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold transition-all duration-300",
                    activeIndex === index ? "bg-gold text-black scale-110" : "bg-zinc-800 text-gold border border-gold/30"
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
                  "transition-all duration-500 text-muted group-hover:text-gold",
                  activeIndex === index ? "rotate-45 text-gold scale-125" : ""
                )} 
              />
            </div>
            
            <motion.div
              initial={false}
              animate={{ 
                height: activeIndex === index ? 'auto' : 0,
                opacity: activeIndex === index ? 1 : 0,
                marginTop: activeIndex === index ? 12 : 0
              }}
              transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
              className="overflow-hidden text-[13px] text-muted leading-relaxed"
            >
              <div className="pl-14 pr-4 pb-4">
                <motion.p 
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: activeIndex === index ? 0 : 10, opacity: activeIndex === index ? 1 : 0 }}
                  className="mb-4"
                >
                  {faq.answer}
                </motion.p>
                <motion.button 
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: activeIndex === index ? 0 : -10, opacity: activeIndex === index ? 1 : 0 }}
                  className="px-4 py-2 bg-gold text-black text-[11px] font-bold rounded-lg hover:bg-white transition-colors flex items-center gap-2"
                >
                  GO <span className="text-[14px]">→</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
