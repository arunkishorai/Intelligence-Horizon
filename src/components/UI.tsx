import { motion } from "motion/react";
import { ReactNode } from "react";

export const Section = ({ 
  children, 
  id, 
  className = "", 
  title, 
  subtitle 
}: { 
  children: ReactNode; 
  id: string; 
  className?: string;
  title?: string;
  subtitle?: string;
}) => {
  return (
    <section id={id} className={`py-24 px-6 md:px-12 border-b border-white/5 relative overflow-hidden ${className}`}>
      <div className="max-w-7xl mx-auto relative z-10">
        {(title || subtitle) && (
          <div className="mb-16">
            {subtitle && (
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4 block"
              >
                {subtitle}
              </motion.span>
            )}
            {title && (
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
              >
                {title}
              </motion.h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export const DataLabel = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`font-mono text-[10px] uppercase tracking-widest opacity-50 ${className}`}>
    {children}
  </span>
);

export const TechCard = ({ title, description, icon: Icon, tags }: { title: string; description: string; icon?: any; tags?: string[] }) => (
  <motion.div 
    whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
    className="glass-panel p-8 group transition-all hover:border-accent/50"
  >
    <div className="flex justify-between items-start mb-6">
      {Icon && <Icon className="w-8 h-8 text-accent opacity-90 group-hover:opacity-100 transition-opacity" />}
      <div className="flex gap-2">
        {tags?.map(tag => (
          <span key={tag} className="text-[10px] font-mono border border-white/20 px-2 py-1 rounded bg-white/10 text-white/80">
            {tag}
          </span>
        ))}
      </div>
    </div>
    <h3 className="text-xl font-display font-bold mb-3 text-white group-hover:text-accent transition-colors">{title}</h3>
    <p className="text-white/80 text-sm leading-relaxed">{description}</p>
  </motion.div>
);
