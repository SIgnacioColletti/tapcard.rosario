'use client'

import { useState, useEffect } from 'react'
import { 
  Zap, Infinity, Globe, Briefcase, BarChart3, Shield, 
  Check, X, ChevronDown, ArrowRight, Play, Star,
  Instagram, Send, Mail, MapPin, Phone
} from 'lucide-react'

export default function TapCardLanding() {
  const [timeLeft, setTimeLeft] = useState({ hours: 47, minutes: 23, seconds: 45 })
  const [cardsLeft] = useState(8)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 }
        if (prev.minutes > 0) return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 }
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const benefits = [
    {
      icon: Zap,
      title: 'Instantáneo',
      description: 'Compartí todos tus datos en menos de 1 segundo. Solo acercá la tarjeta al celular.'
    },
    {
      icon: Infinity,
      title: 'Actualizaciones Ilimitadas',
      description: 'Modificá tu info cuando quieras. Links, redes, portfolio - todo en tiempo real sin reimprimir.'
    },
    {
      icon: Globe,
      title: '100% Ecológico',
      description: 'Eliminá el desperdicio de papel. Una tarjeta para siempre. Profesional y sustentable.'
    },
    {
      icon: Briefcase,
      title: 'Impresión Premium',
      description: 'Diseño en negro mate y dorado que comunica estatus. La primera impresión cuenta.'
    },
    {
      icon: BarChart3,
      title: 'Analytics Integrado',
      description: 'Sabé exactamente cuántas personas vieron tu perfil, cuándo y desde dónde.'
    },
    {
      icon: Shield,
      title: 'Datos Protegidos',
      description: 'Control total sobre tu información. Activá y desactivá campos cuando quieras.'
    }
  ]

  const testimonials = [
    {
      name: 'Martín Rodríguez',
      role: 'Broker Inmobiliario',
      company: 'RE/MAX Premium',
      image: '👨‍💼',
      text: 'Cerré 3 operaciones directamente por la impresión que causó mi TapCard. Los clientes quedaron fascinados con la tecnología.',
      rating: 5
    },
    {
      name: 'Carolina Sánchez',
      role: 'Directora Creativa',
      company: 'Estudio Pixel',
      image: '👩‍🎨',
      text: 'Cambió completamente mi networking. En eventos muestro mi portfolio directo desde la tarjeta. Ya no vuelvo a tarjetas de papel.',
      rating: 5
    },
    {
      name: 'Federico Gómez',
      role: 'CEO',
      company: 'TechStart Rosario',
      image: '👨‍💻',
      text: 'Equipamos a todo el equipo comercial. La inversión se recuperó en 2 semanas con la mejora en conversión de leads.',
      rating: 5
    }
  ]

  const plans = [
    {
      name: 'INDIVIDUAL',
      price: 15900,
      originalPrice: 19900,
      popular: false,
      features: [
        '1 Tarjeta NFC Premium',
        'Diseño negro mate y dorado',
        'Panel web personalizable',
        'Perfil digital ilimitado',
        'Actualizaciones ilimitadas',
        'Soporte por email',
        'Garantía 30 días'
      ],
      notIncluded: [
        'Analytics avanzado',
        'Personalización corporativa',
        'Soporte prioritario'
      ]
    },
    {
      name: 'PROFESIONAL',
      price: 12900,
      priceNote: 'por tarjeta',
      originalPrice: 16900,
      popular: true,
      badge: 'MÁS ELEGIDO',
      features: [
        '3 Tarjetas NFC Premium',
        'Todo del plan Individual +',
        'Analytics completo',
        'Diseños personalizados',
        'Tu logo en la tarjeta',
        'Soporte prioritario WhatsApp',
        '3 perfiles diferentes',
        'Envío express gratis'
      ],
      notIncluded: []
    },
    {
      name: 'EMPRESAS',
      price: 9900,
      priceNote: 'por tarjeta',
      originalPrice: 12900,
      popular: false,
      features: [
        'Desde 10 Tarjetas NFC',
        'Todo del plan Profesional +',
        'Branding corporativo completo',
        'Dashboard de equipo',
        'Gestión centralizada',
        'Cuenta ejecutiva dedicada',
        'Capacitación incluida',
        'Factura A/B'
      ],
      notIncluded: [],
      cta: 'Contactar Ventas'
    }
  ]

  const faqs = [
    {
      q: '¿Qué celulares funcionan con NFC?',
      a: 'iPhone desde XS (2018) en adelante y +90% de Android desde 2016. Prácticamente todos los smartphones actuales tienen NFC integrado.'
    },
    {
      q: '¿Necesito descargar alguna app?',
      a: 'No. El NFC funciona de forma nativa. La persona que recibe tu tarjeta no necesita instalar absolutamente nada - solo acerca el celular.'
    },
    {
      q: '¿Puedo cambiar mi información después de comprar?',
      a: 'Sí, ilimitadas veces. Desde tu panel web actualizás teléfono, email, redes sociales, links, lo que quieras. Los cambios son instantáneos.'
    },
    {
      q: '¿Hacen envíos a todo el país?',
      a: 'Sí. Rosario y zona: 24-48hs. GBA/CABA: 2-4 días. Interior: 3-7 días hábiles. Todas con seguimiento. Envío gratis en pedidos +$50.000.'
    },
    {
      q: '¿Las tarjetas se pueden personalizar?',
      a: 'Totalmente. Agregás tu logo, cambiás colores, incluís foto. Para empresas hacemos diseño corporativo completo con su branding.'
    },
    {
      q: '¿Qué información puedo compartir?',
      a: 'Todo: teléfono, email, WhatsApp, Instagram, LinkedIn, TikTok, web, portfolio, Calendly, PDFs, videos, ubicación. Más de 30 opciones.'
    },
    {
      q: '¿Qué pasa si no me gusta?',
      a: 'Garantía de 30 días sin preguntas. Si no estás 100% satisfecho, te devolvemos el dinero completo.'
    }
  ]

  const comparison = [
    { feature: 'Costo por año', traditional: '$8.000+', tapcard: '$0', highlight: true },
    { feature: 'Actualizaciones', traditional: 'Reimprimir ($8.000)', tapcard: 'Ilimitadas gratis' },
    { feature: 'Impacto visual', traditional: 'Estándar', tapcard: 'Premium luxury' },
    { feature: 'Tecnología', traditional: 'Papel', tapcard: 'NFC última gen' },
    { feature: 'Analytics', traditional: '❌', tapcard: '✅ Completo' },
    { feature: 'Ecológico', traditional: '❌', tapcard: '✅ Cero papel' },
    { feature: 'Tiempo de compartir', traditional: '30-60 segundos', tapcard: '1 segundo' }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* STYLES */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', sans-serif;
          background: #000;
          color: #fff;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Playfair Display', serif;
        }

        .gradient-text {
          background: linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .gold-glow {
          box-shadow: 0 0 40px rgba(255, 215, 0, 0.3);
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .card-hover {
          transition: all 0.3s ease;
        }

        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px rgba(255, 215, 0, 0.2);
        }

        .grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* PROMO BAR */}
      <div className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 text-black py-3 px-4 text-center font-semibold relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10 flex items-center justify-center gap-4 flex-wrap">
          <span className="text-sm md:text-base">🔥 OFERTA EXCLUSIVA: 20% OFF</span>
          <span className="hidden md:inline">•</span>
          <span className="text-sm md:text-base">Quedan solo {cardsLeft} de 15 tarjetas</span>
          <span className="hidden md:inline">•</span>
          <div className="flex items-center gap-2 text-sm md:text-base">
            <span>Termina en:</span>
            <span className="font-mono font-bold">
              {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 grain">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-black to-black"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full">
            <span className="text-yellow-400 font-medium">Tecnología NFC Premium</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Networking</span><br />
            <span className="text-white">de Lujo</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
            La tarjeta de presentación del futuro. Diseño premium en negro mate y dorado.
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Compartí tu información de contacto en 1 segundo. Sin apps, sin papel, sin límites.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a 
              href="#pricing" 
              className="group px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold rounded-full hover:shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Conseguir Mi TapCard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#demo" 
              className="px-8 py-4 bg-white/5 border-2 border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Ver Demo
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">25+</div>
              <div className="text-sm text-gray-400">Profesionales</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">NFC</div>
              <div className="text-sm text-gray-400">Tecnología</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">100%</div>
              <div className="text-sm text-gray-400">Personalizable</div>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO VIDEO/GIF SECTION */}
      <section id="demo" className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            Mirá Cómo Funciona
          </h2>
          <p className="text-xl text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Un simple tap y toda tu información se comparte al instante
          </p>

          <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-black rounded-2xl overflow-hidden gold-glow">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-yellow-500/20 rounded-full flex items-center justify-center">
                  <Play className="w-12 h-12 text-yellow-400" />
                </div>
                <p className="text-xl text-gray-300">
                  Video demo próximamente
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  (Acercá tu tarjeta → Tap → Información compartida)
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-2">1. Acercá</h3>
              <p className="text-gray-400">Tu TapCard al celular</p>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-xl font-bold mb-2">2. Tap</h3>
              <p className="text-gray-400">El NFC se activa automáticamente</p>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">3. Listo</h3>
              <p className="text-gray-400">Tu perfil se abre en su pantalla</p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            Por Qué TapCard
          </h2>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Dejá de usar tarjetas de papel. Entrá al futuro del networking profesional.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="p-8 bg-black/50 rounded-2xl border border-white/10 card-hover"
              >
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            TapCard vs Tarjetas Tradicionales
          </h2>
          <p className="text-xl text-gray-400 text-center mb-16">
            La diferencia es abismal
          </p>

          <div className="overflow-x-auto">
            <table className="w-full bg-white/5 rounded-2xl overflow-hidden">
              <thead className="bg-yellow-500/10 border-b border-yellow-500/20">
                <tr>
                  <th className="py-4 px-6 text-left font-semibold">Característica</th>
                  <th className="py-4 px-6 text-center font-semibold">Tarjetas de Papel</th>
                  <th className="py-4 px-6 text-center font-semibold text-yellow-400">TapCard NFC</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className={`border-b border-white/5 ${row.highlight ? 'bg-yellow-500/5' : ''}`}>
                    <td className="py-4 px-6 font-medium">{row.feature}</td>
                    <td className="py-4 px-6 text-center text-gray-400">{row.traditional}</td>
                    <td className="py-4 px-6 text-center text-yellow-400 font-semibold">{row.tapcard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400 mb-4">
              Con tarjetas de papel gastás $8.000+ por año en reimpresiones.
            </p>
            <p className="text-xl font-bold gradient-text">
              TapCard se paga sola en menos de 2 meses.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Lo Que Dicen Nuestros Clientes
          </h2>

          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ${
                  index === activeTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0'
                }`}
              >
                <div className="bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10">
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{testimonial.image}</div>
                    <div>
                      <div className="font-bold text-lg">{testimonial.name}</div>
                      <div className="text-yellow-400">{testimonial.role}</div>
                      <div className="text-gray-500 text-sm">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeTestimonial ? 'bg-yellow-400 w-8' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            Elegí Tu Plan
          </h2>
          <p className="text-xl text-gray-400 text-center mb-4">
            20% OFF durante las próximas {timeLeft.hours} horas
          </p>
          <p className="text-sm text-gray-500 text-center mb-16">
            ✅ Garantía de 30 días • 🚚 Envío gratis en compras +$50.000 • 💳 3 cuotas sin interés
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl border-2 transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 border-yellow-500 scale-105'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-500 text-black text-sm font-bold rounded-full">
                    {plan.badge}
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold gradient-text">
                      ${plan.price.toLocaleString()}
                    </span>
                    {plan.priceNote && (
                      <span className="text-gray-500 text-sm">{plan.priceNote}</span>
                    )}
                  </div>
                  <div className="text-gray-500 line-through">
                    ${plan.originalPrice.toLocaleString()}
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 opacity-40">
                      <X className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={plan.cta === 'Contactar Ventas' ? 'https://wa.me/5493413245783?text=Hola!%20Quiero%20info%20sobre%20plan%20EMPRESAS' : `https://wa.me/5493413245783?text=Hola!%20Quiero%20comprar%20el%20plan%20${plan.name}`}
                  className={`block w-full py-4 text-center font-bold rounded-full transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black hover:shadow-2xl hover:shadow-yellow-500/50'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {plan.cta || 'Comprar Ahora'}
                </a>
              </div>
            ))}
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">🎁 Garantía Total de 30 Días</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Si no estás 100% satisfecho con tu TapCard, te devolvemos el dinero completo. 
              Sin preguntas, sin complicaciones. Probala sin riesgo.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            Preguntas Frecuentes
          </h2>
          <p className="text-xl text-gray-400 text-center mb-16">
            Todo lo que necesitás saber
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 rounded-xl border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <span className="font-semibold text-lg pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-yellow-400 flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-black via-yellow-900/20 to-black relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-50"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            ¿Listo para el Futuro?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Dejá atrás las tarjetas de papel. Unite a profesionales que ya están usando 
            la tecnología del futuro para hacer networking.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#pricing"
              className="px-10 py-5 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-lg font-bold rounded-full hover:shadow-2xl hover:shadow-yellow-500/50 transition-all"
            >
              Conseguir Mi TapCard Ahora
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <a
              href="https://wa.me/5493413245783?text=Hola!%20Quiero%20información%20sobre%20TapCard"
              className="flex items-center justify-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <Send className="w-6 h-6 text-green-400" />
              <div className="text-left">
                <div className="text-sm text-gray-400">WhatsApp</div>
                <div className="font-semibold">341 324 5783</div>
              </div>
            </a>

            <a
              href="mailto:tapcard25@gmail.com"
              className="flex items-center justify-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <Mail className="w-6 h-6 text-yellow-400" />
              <div className="text-left">
                <div className="text-sm text-gray-400">Email</div>
                <div className="font-semibold">tapcard25@gmail.com</div>
              </div>
            </a>

            <a
              href="https://instagram.com/tapcard.rosario"
              className="flex items-center justify-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <Instagram className="w-6 h-6 text-pink-400" />
              <div className="text-left">
                <div className="text-sm text-gray-400">Instagram</div>
                <div className="font-semibold">@tapcard.rosario</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-white/10 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-4">TapCard</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Networking de lujo con tecnología NFC. Diseño premium para profesionales 
                que valoran la excelencia.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Navegación</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#demo" className="hover:text-yellow-400 transition-colors">Cómo Funciona</a></li>
                <li><a href="#pricing" className="hover:text-yellow-400 transition-colors">Precios</a></li>
                <li><a href="#faq" className="hover:text-yellow-400 transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Política de Devolución</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Rosario, Santa Fe
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  341 324 5783
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  tapcard25@gmail.com
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 TapCard Rosario. Todos los derechos reservados.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/tapcard.rosario" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/5493413245783" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/5493413245783?text=Hola!%20Quiero%20información%20sobre%20TapCard"
        className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50 animate-float"
      >
        <Send className="w-8 h-8 text-white" />
      </a>
    </div>
  )
}
