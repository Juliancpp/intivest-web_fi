import { motion } from 'framer-motion';

interface ProgressDotsProps {
  length: number;
  active: number;
}

export default function ProgressDots({ length, active }: ProgressDotsProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0 }}
          animate={{ 
            scale: 1,
            width: i === active ? 32 : 8,
          }}
          transition={{ duration: 0.3 }}
          className={`h-2 rounded-full transition-all duration-300
            ${i <= active ? 'bg-accent' : 'bg-muted'}
          `}
        />
      ))}
    </div>
  );
}
