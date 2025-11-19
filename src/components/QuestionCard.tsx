import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  type: 'choice' | 'text';
  placeholder?: string;
}

interface QuestionCardProps {
  question: Question;
  selected?: string;
  onAnswer: (answer: string) => void;
  textInput?: string;
  onTextChange?: (value: string) => void;
  onTextSubmit?: () => void;
}

export default function QuestionCard({ 
  question, 
  selected, 
  onAnswer,
  textInput = '',
  onTextChange,
  onTextSubmit
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="bg-card p-8 rounded-2xl shadow-lg border border-border"
    >
      <h2 className="text-2xl font-semibold mb-6 text-foreground">
        {question.question}
      </h2>

      {question.type === 'choice' ? (
        <div className="grid gap-3">
          {question.options.map(opt => {
            const isSelected = selected === opt;
            return (
              <motion.button
                key={opt}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAnswer(opt)}
                className={`p-4 rounded-xl text-left shadow-sm transition-all duration-200
                  ${isSelected 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'bg-secondary/50 hover:bg-secondary text-foreground'
                  }`}
              >
                <span className="text-lg">{opt}</span>
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <input
            type="text"
            value={textInput}
            onChange={(e) => onTextChange?.(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onTextSubmit?.()}
            placeholder={question.placeholder}
            className="input-fintech text-lg"
            autoFocus
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTextSubmit}
            disabled={!textInput.trim()}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continuar
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      )}
    </motion.div>
  );
}
