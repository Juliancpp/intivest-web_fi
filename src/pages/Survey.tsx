import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from '@/components/QuestionCard';
import ProgressDots from '@/components/ProgressDots';
import { ArrowLeft } from 'lucide-react';

const QUESTIONS = [
  { 
    id: 1, 
    question: '¿Cuál es tu nombre?', 
    options: [], 
    type: 'text' as const,
    placeholder: 'Escribe tu nombre...'
  },
  { 
    id: 2, 
    question: '¿Cuál es tu principal objetivo financiero?', 
    options: ['💰 Ahorrar', '📈 Invertir', '💳 Pagar deudas', '📚 Aprender'],
    type: 'choice' as const
  },
  { 
    id: 3, 
    question: '¿Cuál es tu horizonte de inversión?', 
    options: ['⚡ Corto (0-1 año)', '🎯 Medio (1-5 años)', '🌟 Largo (5+ años)'],
    type: 'choice' as const
  },
  { 
    id: 4, 
    question: '¿Cuánto riesgo estás dispuesto a asumir?', 
    options: ['🛡️ Bajo', '⚖️ Moderado', '🚀 Alto'],
    type: 'choice' as const
  },
  { 
    id: 5, 
    question: '¿Con qué frecuencia quieres recibir recomendaciones?', 
    options: ['📅 Diaria', '📆 Semanal', '📊 Mensual'],
    type: 'choice' as const
  }
];

export default function Survey() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [textInput, setTextInput] = useState('');
  const lockRef = useRef(false);

  const handleAnswer = (opt: string) => {
    if (lockRef.current) return;
    lockRef.current = true;

    const next = [...answers];
    next[index] = opt;
    setAnswers(next);
    setTextInput('');

    setTimeout(() => {
      lockRef.current = false;
      if (index < QUESTIONS.length - 1) {
        setIndex(i => i + 1);
      } else {
        navigate('/welcome', { state: { name: next[0] || 'Usuario', answers: next } });
      }
    }, 350);
  };

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      handleAnswer(textInput.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 gradient-bg opacity-5" />
      <div className="absolute top-10 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-8 shadow-2xl"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <motion.button
              whileHover={{ x: -5 }}
              onClick={() => index > 0 ? setIndex(i => i - 1) : navigate('/')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </motion.button>

            <div className="text-center flex-1">
              <h1 className="text-2xl font-bold">Cuéntanos sobre ti</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Pregunta {index + 1} de {QUESTIONS.length}
              </p>
            </div>

            <div className="w-6" /> {/* Spacer for alignment */}
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <QuestionCard
              key={QUESTIONS[index].id}
              question={QUESTIONS[index]}
              selected={answers[index]}
              onAnswer={handleAnswer}
              textInput={textInput}
              onTextChange={setTextInput}
              onTextSubmit={handleTextSubmit}
            />
          </AnimatePresence>

          {/* Progress Dots */}
          <div className="mt-8">
            <ProgressDots length={QUESTIONS.length} active={index} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
