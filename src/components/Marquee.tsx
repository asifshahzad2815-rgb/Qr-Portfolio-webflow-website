import { motion } from 'motion/react';

export default function Marquee() {
  const text = "Webflow Asif Shahzad Design • Master Architect • Full-Site Build • Performance Focused • ";
  
  return (
    <div className="h-12 bg-gold rounded-full overflow-hidden flex items-center border border-gold/50 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex whitespace-nowrap"
      >
        <span className="text-[16px] font-bold text-black uppercase tracking-[3px] px-10">
          {text}{text}{text}{text}
        </span>
      </motion.div>
    </div>
  );
}
