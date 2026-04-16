import { motion } from 'motion/react';

interface GridSectionProps {
  isGrade?: boolean;
  isAbout?: boolean;
  isService?: boolean;
  isProcess?: boolean;
  isContact?: boolean;
}

export default function GridSection({ isGrade, isAbout, isService, isProcess, isContact }: GridSectionProps) {
  if (isGrade) {
    return (
      <motion.div
        id="services"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="h-[180px] bg-card rounded-2xl border border-border p-6 flex items-center gap-5 hover:border-gold transition-colors duration-300 group"
      >
        <div className="w-[140px] h-[140px] bg-zinc-900 rounded-xl border border-dashed border-zinc-700 flex items-center justify-center text-[10px] text-zinc-500 text-center px-4 group-hover:border-gold transition-colors">
          WEB-FULL IMAGE
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold mb-2 group-hover:text-gold transition-colors">Grade Performance</h2>
          <p className="text-sm text-muted leading-relaxed">
            Every pixel is graded for quality. Our Webflow implementation ensures 100/100 performance scores.
          </p>
        </div>
      </motion.div>
    );
  }

  if (isAbout) {
    return (
      <motion.div
        id="about"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="h-[180px] bg-zinc-900 rounded-2xl border border-border p-6 flex flex-col justify-center relative hover:border-gold transition-colors duration-300 group"
      >
        <div className="absolute top-5 right-5 bg-gold text-black text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider">
          RESPONSIVE
        </div>
        <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-gold">Webflow About</h3>
        <p className="text-sm text-zinc-300 leading-relaxed">
          Asif Shahzad provides end-to-end design solutions that merge aesthetic brilliance with the technical power of Webflow CMS.
        </p>
      </motion.div>
    );
  }

  if (isService) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="h-[180px] bg-card rounded-2xl border border-border p-6 flex flex-col justify-center hover:border-gold transition-colors duration-300 group"
      >
        <h3 className="text-lg font-bold mb-2 group-hover:text-gold transition-colors uppercase tracking-tight">Webflow CMS</h3>
        <p className="text-sm text-muted leading-relaxed">
          Dynamic content management systems built for scale and ease of use. Empower your team to update content without breaking the design.
        </p>
      </motion.div>
    );
  }

  if (isProcess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="h-[180px] bg-card rounded-2xl border border-border p-6 flex flex-col justify-center hover:border-gold transition-colors duration-300 group"
      >
        <h3 className="text-lg font-bold mb-2 group-hover:text-gold transition-colors uppercase tracking-tight">Webflow E-commerce</h3>
        <p className="text-sm text-muted leading-relaxed">
          Custom shopping experiences that convert. From product pages to checkout, every step is optimized for the user journey.
        </p>
      </motion.div>
    );
  }

  if (isContact) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="h-[180px] bg-gold rounded-2xl border border-border p-6 flex flex-col justify-center hover:bg-gold/90 transition-colors duration-300 group"
      >
        <h3 className="text-lg font-bold mb-2 text-black uppercase tracking-tight">Webflow SEO</h3>
        <p className="text-sm text-black/80 leading-relaxed">
          Technical SEO optimization built directly into the Webflow structure. Rank higher and reach more customers organically.
        </p>
      </motion.div>
    );
  }

  return null;
}
