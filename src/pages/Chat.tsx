import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, TrendingUp, DollarSign, PieChart } from 'lucide-react';

interface Message {
  from: 'ai' | 'user';
  text: string;
  timestamp?: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      from: 'ai', 
      text: '¡Hola! 👋 Soy Inti, tu asistente financiero inteligente. Puedo ayudarte con inversiones, ahorros, y análisis de mercado. ¿En qué te ayudo hoy?',
      timestamp: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    { icon: TrendingUp, label: 'Mercados', prompt: '¿Cómo están los mercados hoy?' },
    { icon: DollarSign, label: 'Ahorros', prompt: 'Consejos para ahorrar dinero' },
    { icon: PieChart, label: 'Portafolio', prompt: 'Analiza mi portafolio' },
  ];

  const send = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      from: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(m => [...m, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        'Excelente pregunta. Basándome en tu perfil financiero, te recomiendo diversificar tu portafolio en un 60% en ETFs de bajo riesgo y un 40% en acciones de tecnología. 📊',
        'Los mercados están mostrando una tendencia alcista. Las acciones de energía renovable están teniendo un buen desempeño hoy. 🌱',
        'Para optimizar tus ahorros, considera automatizar una transferencia mensual del 20% de tus ingresos a una cuenta de alto rendimiento. 💰',
        'He analizado los datos recientes y detecto una oportunidad de inversión en el sector de tecnología limpia. ¿Te gustaría más detalles? 🔍',
      ];

      const aiMessage: Message = {
        from: 'ai',
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(m => [...m, aiMessage]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="h-screen flex flex-col bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 gradient-bg opacity-5" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-success/10 rounded-full blur-3xl float" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl float" style={{ animationDelay: '1s' }} />
      
      {/* Header */}
      <div className="glass border-b border-border p-4 flex items-center gap-4 shadow-sm relative z-10">
        <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center pulse-glow">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg">Inti AI</h1>
          <p className="text-sm text-muted-foreground">Tu asistente financiero</p>
        </div>
        <div className="ml-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/20 text-success text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            En línea
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 relative z-10">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${msg.from === 'user' ? 'order-2' : 'order-1'}`}>
                <div
                  className={`p-4 rounded-2xl shadow-md
                    ${msg.from === 'ai' 
                      ? 'bg-card border border-border rounded-tl-none' 
                      : 'bg-primary text-primary-foreground rounded-tr-none'
                    }
                  `}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
                {msg.timestamp && (
                  <p className={`text-xs text-muted-foreground mt-1 ${msg.from === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-card border border-border p-4 rounded-2xl rounded-tl-none shadow-md">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}

      {/* Quick Actions */}
      {messages.length === 1 && (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-2 justify-center pt-4 relative z-10"
          >
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => send(action.prompt)}
                  className="glass px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium hover:border-accent transition-all"
                >
                  <Icon className="w-4 h-4 text-accent" />
                  {action.label}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="glass border-t border-border p-4 relative z-10">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && send()}
            className="input-fintech flex-1"
            placeholder="Escribe tu mensaje..."
            disabled={isTyping}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => send()}
            disabled={!input.trim() || isTyping}
            className="btn-accent px-6 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-2">
          Inti puede cometer errores. Considera verificar información importante.
        </p>
      </div>
    </div>
  );
}
