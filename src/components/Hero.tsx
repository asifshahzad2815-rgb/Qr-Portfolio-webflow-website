import { motion } from 'motion/react';

interface HeroProps {
  isLeft?: boolean;
  isRight?: boolean;
}

export default function Hero({ isLeft, isRight }: HeroProps) {
  if (isLeft) {
    return (
      <motion.div
        id="home"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="h-[280px] bg-card rounded-2xl border border-border p-8 flex items-center gap-6 hover:border-gold transition-colors duration-300 group"
      >
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-border group-hover:border-gold transition-colors shrink-0">
          <img 
            src="https://picsum.photos/seed/asif-profile/200/200" 
            alt="Asif" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold tracking-tighter leading-[1.1] mb-3 group-hover:text-gold transition-colors">
            Asif Shahzad
          </h1>
          <p className="text-xs text-muted leading-relaxed max-w-[300px]">
            Elevating digital experiences through intentional design and Webflow mastery. 
            Specializing in conversion-optimized landing pages.
          </p>
        </div>
      </motion.div>
    );
  }

  if (isRight) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="h-[280px] bg-card rounded-2xl border border-border flex items-center justify-center overflow-hidden relative group hover:border-gold transition-colors duration-300"
      >
        <div className="absolute inset-0 bg-black/40 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-2xl font-black text-gold tracking-tighter">
            WEBFLOW EXPERT
          </span>
        </div>
        <img
          src="input_file_0.png"
          alt="Asif Shahzad"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    );
  }

  return null;
}
