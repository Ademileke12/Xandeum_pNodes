import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface MetricCardProps {
  title: string;
  value: number | string;
  suffix?: string;
  icon: React.ReactNode;
  delay?: number;
}

export function MetricCard({ title, value, suffix = '', icon, delay = 0 }: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = typeof value === 'number' ? value : parseFloat(value.toString());

  useEffect(() => {
    if (typeof value === 'number') {
      const duration = 1000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setDisplayValue(numericValue);
          clearInterval(timer);
        } else {
          setDisplayValue(current);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [value, numericValue]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="glass-panel glass-panel-hover rounded-xl p-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan/10 rounded-full blur-3xl" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-sans font-medium text-[#e8edf5]/60 uppercase tracking-wider">
            {title}
          </span>
          <div className="text-cyan">{icon}</div>
        </div>
        
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-display font-bold text-[#e8edf5]">
            {typeof value === 'number' 
              ? Math.round(displayValue).toLocaleString()
              : value
            }
          </span>
          {suffix && (
            <span className="text-xl font-display font-bold text-[#e8edf5]/60">
              {suffix}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
