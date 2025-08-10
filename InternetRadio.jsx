import React from 'react';
import { Wifi, Signal, Globe, Zap, Shield, Clock, MapPin, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const InternetRadio = ({ onNavigate }) => {
  const advantages = [
    {
      icon: Signal,
      title: 'Cobertura Amplia',
      description: 'Llegamos a zonas donde otros proveedores no pueden, incluso en áreas rurales y de difícil acceso.'
    },
    {
      icon: Zap,
      title: 'Velocidad Constante',
      description: 'Velocidades simétricas de hasta 100 Mbps sin degradación por distancia o clima.'
    },
    {
      icon: Shield,
      title: 'Conexión Segura',
      description: 'Tecnología encriptada que protege tus datos con los más altos estándares de seguridad.'
    },
    {
      icon: Clock,
      title: 'Instalación Rápida',
      description: 'Sin obras, sin cables, sin esperas. Instalación profesional en menos de 24 horas.'
    },
    {
      icon: Globe,
      title: 'Sin Límites',
      description: 'Internet ilimitado sin restricciones de descarga o navegación.'
    },
    {
      icon: MapPin,
      title: 'Cobertura Nacional',
      description: 'Red en expansión que cubre las principales ciudades y zonas rurales de Argentina.'
    }
  ];

  const technicalSpecs = [
    { label: 'Frecuencia', value: '5.8 GHz' },
    { label: 'Latencia', value: '< 10ms' },
    { label: 'Disponibilidad', value: '99.9%' },
    { label: 'Velocidad Máxima', value: '100 Mbps' },
    { label: 'Alcance', value: 'Hasta 50 km' },
    { label: 'Tiempo de Instalación', value: '2-4 horas' }
  ];

  const coverageAreas = [
    'Buenos Aires y Gran Buenos Aires',
    'Córdoba Capital y alrededores',
    'Rosario y zona metropolitana',
    'Mendoza y Valle de Uco',
    'Mar del Plata y costa atlántica',
    'Bariloche y región andina',
    'Salta y noroeste argentino',
    'Neuquén y región patagónica'
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-bg">
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Internet Vía Radio
              <span className="block text-accent">Tecnología del Futuro</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Descubrí la revolución en conectividad que está transformando 
              la forma de acceder a internet en Argentina
            </p>
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100"
              onClick={() => onNavigate('contact')}
            >
              Solicitar Información
            </Button>
          </div>
        </div>
      </section>

      {/* What is Radio Internet */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                ¿Qué es Internet Vía Radio?
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                El internet vía radio es una tecnología de comunicación inalámbrica que utiliza 
                ondas de radio para transmitir datos a alta velocidad. A diferencia de las conexiones 
                tradicionales por cable o fibra óptica, nuestra tecnología no requiere infraestructura 
                física compleja, lo que nos permite llegar a cualquier ubicación con una antena 
                receptora y línea de vista a nuestras torres de transmisión.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Cómo Funciona
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Torres de Transmisión</h4>
                      <p className="text-gray-600">Nuestras torres estratégicamente ubicadas transmiten señales de alta frecuencia.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Antena Receptora</h4>
                      <p className="text-gray-600">Una antena compacta en tu hogar o empresa recibe la señal.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Conexión Directa</h4>
                      <p className="text-gray-600">El equipo convierte la señal en internet de alta velocidad para todos tus dispositivos.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Especificaciones Técnicas
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {technicalSpecs.map((spec, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold text-primary">{spec.value}</div>
                      <div className="text-sm text-gray-600">{spec.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ventajas del Internet Vía Radio
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubrí por qué miles de argentinos eligen nuestra tecnología
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <advantage.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Cobertura Nacional
              </h2>
              <p className="text-xl text-gray-600">
                Nuestra red se expande constantemente para llegar a más argentinos
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Zonas de Cobertura Actual
                </h3>
                <div className="space-y-3">
                  {coverageAreas.map((area, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{area}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button 
                    onClick={() => onNavigate('contact')}
                    className="w-full sm:w-auto"
                  >
                    Consultar Cobertura en Mi Zona
                  </Button>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  ¿No estás en nuestra zona de cobertura?
                </h3>
                <p className="text-gray-600 mb-6">
                  Estamos expandiendo nuestra red constantemente. Dejanos tus datos 
                  y te avisaremos cuando lleguemos a tu zona.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Wifi className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-600">Expansión mensual de cobertura</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Signal className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-600">Prioridad en zonas de alta demanda</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-600">Notificación automática de disponibilidad</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-6"
                  onClick={() => onNavigate('contact')}
                >
                  Solicitar Notificación
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Experimentá la Diferencia
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a la revolución del internet vía radio y descubrí una nueva forma de conectarte
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100"
              onClick={() => onNavigate('contact')}
            >
              Solicitar Instalación
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary"
              onClick={() => onNavigate('about')}
            >
              Conocer Más Sobre VeloxNet
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InternetRadio;

