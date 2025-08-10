import React from 'react';
import { Building, Shield, Leaf, Users, Award, Globe, TrendingUp, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Company = ({ onNavigate }) => {
  const differentiators = [
    {
      icon: Shield,
      title: 'Tecnología Propia',
      description: 'Desarrollamos y mantenemos nuestra propia infraestructura tecnológica, garantizando control total sobre la calidad del servicio.'
    },
    {
      icon: Users,
      title: 'Atención Personalizada',
      description: 'Cada cliente es único. Ofrecemos soluciones personalizadas y atención directa con nuestro equipo de especialistas.'
    },
    {
      icon: TrendingUp,
      title: 'Innovación Constante',
      description: 'Invertimos continuamente en I+D para mantenernos a la vanguardia de las tecnologías de comunicación inalámbrica.'
    },
    {
      icon: Globe,
      title: 'Cobertura Integral',
      description: 'Nuestra red alcanza tanto zonas urbanas como rurales, conectando comunidades donde otros no llegan.'
    }
  ];

  const certifications = [
    {
      title: 'ISO 9001:2015',
      description: 'Certificación de Calidad en Gestión de Servicios'
    },
    {
      title: 'ISO 27001',
      description: 'Seguridad de la Información'
    },
    {
      title: 'ENACOM',
      description: 'Licencia Nacional de Telecomunicaciones'
    },
    {
      title: 'IRAM',
      description: 'Normas Argentinas de Calidad'
    }
  ];

  const socialResponsibility = [
    {
      icon: Leaf,
      title: 'Compromiso Ambiental',
      description: 'Utilizamos energías renovables en nuestras torres y promovemos prácticas sustentables en todas nuestras operaciones.'
    },
    {
      icon: Users,
      title: 'Inclusión Digital',
      description: 'Programas especiales para escuelas rurales y organizaciones sin fines de lucro, facilitando el acceso a la educación digital.'
    },
    {
      icon: Heart,
      title: 'Desarrollo Local',
      description: 'Priorizamos la contratación de personal local y colaboramos con proveedores de cada región donde operamos.'
    }
  ];

  const partnerships = [
    'Ministerio de Modernización de Argentina',
    'Universidades Nacionales',
    'Cámaras de Comercio Regionales',
    'Cooperativas de Servicios Públicos',
    'Organizaciones de Desarrollo Rural'
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-bg">
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              VeloxNet
              <span className="block text-accent">Empresa</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              Líderes en innovación tecnológica y excelencia en servicios de telecomunicaciones
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Información Institucional
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Sobre VeloxNet S.A.
                </h3>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <strong>Razón Social:</strong> VeloxNet Telecomunicaciones S.A.
                  </p>
                  <p>
                    <strong>CUIT:</strong> 30-12345678-9
                  </p>
                  <p>
                    <strong>Fundación:</strong> 2018
                  </p>
                  <p>
                    <strong>Sede Central:</strong> Buenos Aires, Argentina
                  </p>
                  <p>
                    <strong>Empleados:</strong> Más de 500 profesionales
                  </p>
                  <p>
                    <strong>Cobertura:</strong> Nacional con presencia en 15 provincias
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Nuestros Números
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">100K+</div>
                    <div className="text-sm text-gray-600">Clientes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-sm text-gray-600">Torres</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">15</div>
                    <div className="text-sm text-gray-600">Provincias</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">24/7</div>
                    <div className="text-sm text-gray-600">Soporte</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestros Diferenciales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Lo que nos distingue como líderes en el mercado de telecomunicaciones
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {differentiators.map((diff, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <diff.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{diff.title}</h3>
                      <p className="text-gray-600">{diff.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Certificaciones y Licencias
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nuestro compromiso con la calidad respaldado por certificaciones internacionales
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{cert.title}</h3>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Responsibility */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Responsabilidad Social
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nuestro compromiso va más allá de la conectividad, trabajamos por un futuro mejor para Argentina
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {socialResponsibility.map((item, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg h-full">
                <CardContent className="p-8 text-center h-full flex flex-col">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-gray-600 flex-grow">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Alianzas Estratégicas
              </h2>
              <p className="text-xl text-gray-600">
                Trabajamos junto a organizaciones líderes para fortalecer el ecosistema digital argentino
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Nuestros Socios
                </h3>
                <div className="space-y-4">
                  {partnerships.map((partner, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-gray-700">{partner}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  ¿Querés ser nuestro socio?
                </h3>
                <p className="text-gray-600 mb-6">
                  Estamos siempre abiertos a nuevas alianzas que nos permitan 
                  expandir nuestro alcance y mejorar nuestros servicios.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Building className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-600">Alianzas comerciales</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-600">Programas de distribución</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-600">Proyectos de expansión</span>
                  </div>
                </div>
                <Button 
                  className="w-full mt-6"
                  onClick={() => onNavigate('contact')}
                >
                  Contactar Área Comercial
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
            Conocé Más Sobre VeloxNet
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Descubrí por qué somos la empresa líder en internet vía radio en Argentina
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100"
              onClick={() => onNavigate('contact')}
            >
              Contactanos
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary"
              onClick={() => onNavigate('about')}
            >
              Nuestra Historia
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;

