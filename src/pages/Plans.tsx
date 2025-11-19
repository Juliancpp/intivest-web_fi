import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, ArrowLeft } from 'lucide-react';

export default function Plans() {
  const navigate = useNavigate();

  const plans = [
    {
      name: 'Plan Gratis',
      price: '$0',
      period: '/mes',
      description: 'Perfecto para comenzar tu educación financiera',
      icon: Zap,
      color: 'secondary',
      features: [
        'Contenido educativo básico',
        'Artículos y guías semanales',
        'Calculadora de ahorros',
        'Comunidad de aprendizaje',
      ],
      cta: 'Comenzar gratis',
      action: () => navigate('/chat'),
    },
    {
      name: 'Plan Premium',
      price: '$29',
      period: '/mes',
      description: 'Pronósticos financieros con IA y análisis avanzado',
      icon: Sparkles,
      color: 'accent',
      features: [
        'Todo lo del Plan Gratis',
        'Pronósticos con IA en tiempo real',
        'Recomendaciones personalizadas',
        'Análisis de portafolio avanzado',
        'Chat prioritario con asesores',
        'Alertas automáticas',
      ],
      cta: 'Suscribirme ahora',
      action: () => alert('Redirigiendo al checkout... 🚀'),
      highlighted: true,
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg opacity-5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </motion.button>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Elige tu plan perfecto
          </h1>
          <p className="text-lg text-muted-foreground">
            Comienza gratis o desbloquea todo el potencial con Premium
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`glass p-8 rounded-3xl shadow-xl relative overflow-hidden
                  ${plan.highlighted ? 'border-2 border-accent pulse-glow' : 'border border-border'}
                `}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-1 text-sm font-semibold rounded-bl-xl">
                    Más popular
                  </div>
                )}

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 
                  ${plan.color === 'accent' ? 'bg-accent/20' : 'bg-secondary'}
                `}>
                  <Icon className={`w-8 h-8 ${plan.color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                </div>

                {/* Plan Info */}
                <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={plan.action}
                  className={`w-full py-4 rounded-xl font-semibold shadow-md transition-all duration-300
                    ${plan.highlighted 
                      ? 'bg-accent text-accent-foreground hover:shadow-[0_0_24px_hsl(158_64%_52%_/_0.4)]' 
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }
                  `}
                >
                  {plan.cta}
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8 text-sm text-muted-foreground"
        >
          <p>✓ Cancela cuando quieras • Sin compromisos • Soporte 24/7</p>
        </motion.div>
      </div>
    </div>
  );
}
