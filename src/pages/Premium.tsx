import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, TrendingUp, DollarSign, PieChart, Newspaper, Users, MessageSquare, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  from: 'ai' | 'user';
  text: string;
  timestamp?: string;
}

type Section = 'chat' | 'news' | 'advisors';

export default function Premium() {
  const [activeSection, setActiveSection] = useState<Section>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    { 
      from: 'ai', 
      text: '¡Hola! 👋 Soy Inti Premium, tu asistente financiero avanzado. Con tu plan premium tienes acceso a análisis en tiempo real, alertas personalizadas y mucho más. ¿En qué te ayudo hoy?',
      timestamp: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    { icon: TrendingUp, label: 'Análisis de Mercado', prompt: 'Dame un análisis completo del mercado actual' },
    { icon: DollarSign, label: 'Estrategia de Ahorro', prompt: 'Crea una estrategia de ahorro personalizada' },
    { icon: PieChart, label: 'Diversificación', prompt: 'Ayúdame a diversificar mi portafolio' },
  ];

  const newsItems = [
    { title: 'Mercados alcanzan nuevos máximos históricos', time: 'Hace 2 horas', category: 'Mercados' },
    { title: 'Nuevas regulaciones para criptomonedas en Latam', time: 'Hace 4 horas', category: 'Cripto' },
    { title: 'Análisis: Mejor momento para invertir en tecnología', time: 'Hace 1 día', category: 'Tech' },
    { title: 'Inflación muestra tendencia a la baja', time: 'Hace 2 días', category: 'Economía' },
  ];

  const advisors = [
    { name: 'María González', specialty: 'Inversiones de Alto Rendimiento', status: 'online', image: '👩‍💼' },
    { name: 'Carlos Ruiz', specialty: 'Planificación de Retiro', status: 'online', image: '👨‍💼' },
    { name: 'Ana Torres', specialty: 'Criptomonedas y Blockchain', status: 'offline', image: '👩‍💻' },
    { name: 'Diego Morales', specialty: 'Bienes Raíces', status: 'online', image: '👨‍💻' },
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

    setTimeout(() => {
      const responses = [
        'Excelente pregunta. Como usuario Premium, puedo ofrecerte un análisis detallado. Los mercados están mostrando señales alcistas en tecnología y energía renovable. Te recomiendo diversificar 40% en ETFs tech, 30% en energía verde y 30% en bonos de bajo riesgo. 📊',
        'Basándome en tu perfil Premium, he detectado 3 oportunidades de inversión con alto potencial: 1) Acciones de IA emergente 2) Fondos sostenibles ESG 3) Bienes raíces tokenizados. ¿Te gustaría profundizar en alguna? 💎',
        'Tu portafolio Premium está optimizado. Sin embargo, detecto que podrías mejorar tu posición en mercados emergentes. Te sugiero reasignar un 15% hacia Asia-Pacífico para mayor diversificación. 🌏',
        'Como usuario Premium tienes acceso a alertas en tiempo real. He configurado notificaciones para cuando tus activos se muevan más del 5%. También te enviaré análisis semanales personalizados. 🔔',
      ];

      const aiMessage: Message = {
        from: 'ai',
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(m => [...m, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-screen flex bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 gradient-bg opacity-5" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-success/10 rounded-full blur-3xl float" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl float" style={{ animationDelay: '1s' }} />

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 0 }}
        className="glass border-r border-border relative z-10 overflow-hidden"
      >
        <div className="p-6 space-y-6 w-[280px]">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              IntiVest Premium
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveSection('chat')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeSection === 'chat' 
                  ? 'bg-primary text-primary-foreground shadow-lg' 
                  : 'hover:bg-muted/50'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="font-medium">Chat IA</span>
            </button>

            <button
              onClick={() => setActiveSection('news')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeSection === 'news' 
                  ? 'bg-primary text-primary-foreground shadow-lg' 
                  : 'hover:bg-muted/50'
              }`}
            >
              <Newspaper className="w-5 h-5" />
              <span className="font-medium">Noticias</span>
            </button>

            <button
              onClick={() => setActiveSection('advisors')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeSection === 'advisors' 
                  ? 'bg-primary text-primary-foreground shadow-lg' 
                  : 'hover:bg-muted/50'
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="font-medium">Asesores</span>
            </button>
          </nav>

          <div className="glass p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-medium">Plan Premium Activo</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Acceso ilimitado a todas las funciones
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <div className="glass border-b border-border p-4 flex items-center gap-4 shadow-sm">
          {!sidebarOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          )}
          
          <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center pulse-glow">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg">
              {activeSection === 'chat' && 'Chat Premium IA'}
              {activeSection === 'news' && 'Noticias Financieras'}
              {activeSection === 'advisors' && 'Asesores Personales'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {activeSection === 'chat' && 'Análisis avanzado en tiempo real'}
              {activeSection === 'news' && 'Actualizaciones del mercado'}
              {activeSection === 'advisors' && 'Expertos a tu disposición'}
            </p>
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeSection === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              {/* Welcome Banner */}
              <div className="glass m-6 p-6 rounded-2xl border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
                <h2 className="text-2xl font-bold mb-2">¡Bienvenido a IntiVest Premium! 🎉</h2>
                <p className="text-muted-foreground">
                  Ahora tienes acceso a análisis avanzados, alertas en tiempo real y asesoría personalizada. 
                  Estamos aquí para maximizar tu potencial financiero.
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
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

                {messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-wrap gap-2 justify-center pt-4"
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
              <div className="glass border-t border-border p-4">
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
              </div>
            </motion.div>
          )}

          {activeSection === 'news' && (
            <motion.div
              key="news"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 overflow-y-auto p-6"
            >
              <div className="max-w-4xl mx-auto space-y-4">
                <h2 className="text-2xl font-bold mb-6">Últimas Noticias Financieras</h2>
                {newsItems.map((news, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass p-6 rounded-2xl hover:border-primary/50 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <span className="text-xs font-semibold text-accent">{news.category}</span>
                        <h3 className="text-lg font-semibold mt-1 mb-2">{news.title}</h3>
                        <p className="text-sm text-muted-foreground">{news.time}</p>
                      </div>
                      <Newspaper className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'advisors' && (
            <motion.div
              key="advisors"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 overflow-y-auto p-6"
            >
              <div className="max-w-4xl mx-auto space-y-4">
                <h2 className="text-2xl font-bold mb-6">Asesores Disponibles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {advisors.map((advisor, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass p-6 rounded-2xl hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{advisor.image}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{advisor.name}</h3>
                            <span className={`w-2 h-2 rounded-full ${advisor.status === 'online' ? 'bg-success' : 'bg-muted'}`} />
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{advisor.specialty}</p>
                          <Button 
                            size="sm" 
                            className="w-full"
                            disabled={advisor.status === 'offline'}
                          >
                            {advisor.status === 'online' ? 'Iniciar Consulta' : 'No Disponible'}
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
