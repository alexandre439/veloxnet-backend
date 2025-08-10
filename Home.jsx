import React from 'react';
import { ArrowRight, Wifi, Shield, Zap, Users, Star, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = ({ onNavigate }) => {
  const features = [
    {
      icon: Wifi,
      title: 'Conexión Estable',
      description: 'Internet vía radio con 99.9% de disponibilidad y velocidades de hasta 100 Mbps.'
    },
    {
      icon: Shield,
      title: 'Seguridad Garantizada',
      description: 'Conexiones encriptadas y protegidas con los más altos estándares de seguridad.'
    },
    {
      icon: Zap,
      title: 'Instalación Rápida',
      description: 'Instalación profesional en menos de 24 horas sin obras ni cables.'
    },
    {
      icon: Users,
      title: 'Soporte 24/7',
      description: 'Atención al cliente las 24 horas, los 7 días de la semana.'
    }
  ];

  const testimonials = [
    {
      name: 'María González',
      location: 'Buenos Aires',
      rating: 5,
      comment: 'Excelente servicio, la velocidad es constante y el soporte técnico muy eficiente.'
    },
    {
      name: 'Carlos Rodríguez',
      location: 'Córdoba',
      rating: 5,
      comment: 'Después de años con problemas de conectividad, VeloxNet fue la solución perfecta.'
    },
    {
      name: 'Ana Martínez',
      location: 'Rosario',
      rating: 5,
      comment: 'La instalación fue súper rápida y el precio muy competitivo. Muy recomendable.'
    }
  ];

  const plans = [
    {
      name: 'Básico',
      speed: '25 Mbps',
      price: '$8.500',
      features: ['Ideal para navegación', 'Streaming HD', 'Hasta 3 dispositivos', 'Soporte técnico']
    },
    {
      name: 'Familiar',
      speed: '50 Mbps',
      price: '$12.900',
      features: ['Perfecto para familias', 'Streaming 4K', 'Hasta 8 dispositivos', 'Soporte prioritario'],
      popular: true
    },
    {
      name: 'Premium',
      speed: '100 Mbps',
      price: '$18.500',
      features: ['Máxima velocidad', 'Gaming online', 'Dispositivos ilimitados', 'Soporte VIP']
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-bg">
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Internet Vía Radio
            <span className="block text-accent">de Alta Velocidad</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Conectate a la mejor experiencia de internet en Argentina. 
            Velocidad, estabilidad y cobertura sin límites.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100"
              onClick={() => onNavigate('contact')}
            >
              Solicitar Instalación
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary"
              onClick={() => onNavigate('login')}
            >
              Área de Clientes
            </Button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 pulse-animation"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir VeloxNet?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ofrecemos la mejor tecnología de internet vía radio con beneficios únicos
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Planes que se adaptan a vos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Elegí el plan perfecto para tu hogar o empresa
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`hover-lift relative ${plan.popular ? 'border-primary border-2 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Más Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-gray-600">/mes</span>
                  </div>
                  <div className="text-xl font-semibold text-gray-700 mb-6">{plan.speed}</div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                    onClick={() => onNavigate('contact')}
                  >
                    Contratar Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 section-bg relative">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Miles de familias y empresas confían en VeloxNet
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-effect border-white/20 hover-lift">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-white mb-4 italic">"{testimonial.comment}"</p>
                  <div className="text-gray-200">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            ¿Listo para la mejor conexión?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a miles de argentinos que ya disfrutan de internet vía radio de alta velocidad
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100"
              onClick={() => onNavigate('contact')}
            >
              Contactanos Ahora
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary"
              onClick={() => onNavigate('internet')}
            >
              Ver Más Información
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

