import React from 'react';
import { Users, Target, Heart, Award, Calendar, MapPin, Wifi, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const About = ({ onNavigate }) => {
  const values = [
    {
      icon: Target,
      title: 'Misión',
      description: 'Democratizar el acceso a internet de alta velocidad en Argentina, llevando conectividad confiable a cada rincón del país mediante tecnología vía radio innovadora.'
    },
    {
      icon: Heart,
      title: 'Visión',
      description: 'Ser el proveedor líder de internet vía radio en Argentina, reconocido por nuestra excelencia en servicio, innovación tecnológica y compromiso con las comunidades.'
    },
    {
      icon: Award,
      title: 'Valores',
      description: 'Integridad, innovación, excelencia en el servicio, compromiso social y responsabilidad ambiental guían cada una de nuestras decisiones y acciones.'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'Fundación de VeloxNet',
      description: 'Iniciamos operaciones con la visión de revolucionar la conectividad en Argentina.'
    },
    {
      year: '2019',
      title: 'Primera Torre de Transmisión',
      description: 'Instalamos nuestra primera torre en Buenos Aires, conectando los primeros 100 clientes.'
    },
    {
      year: '2020',
      title: 'Expansión Nacional',
      description: 'Expandimos la cobertura a Córdoba, Rosario y Mendoza, alcanzando 5,000 clientes.'
    },
    {
      year: '2021',
      title: 'Tecnología 5G',
      description: 'Implementamos tecnología de quinta generación, mejorando velocidades y latencia.'
    },
    {
      year: '2022',
      title: '50,000 Clientes',
      description: 'Alcanzamos la marca de 50,000 clientes satisfechos en todo el país.'
    },
    {
      year: '2023',
      title: 'Cobertura Rural',
      description: 'Lanzamos el programa de conectividad rural, llegando a zonas remotas.'
    },
    {
      year: '2024',
      title: 'Liderazgo Nacional',
      description: 'Nos consolidamos como el proveedor líder de internet vía radio en Argentina.'
    }
  ];

  const stats = [
    { number: '100,000+', label: 'Clientes Conectados' },
    { number: '500+', label: 'Torres de Transmisión' },
    { number: '99.9%', label: 'Disponibilidad del Servicio' },
    { number: '24/7', label: 'Soporte Técnico' }
  ];

  const team = [
    {
      name: 'Dr. Roberto Fernández',
      position: 'CEO y Fundador',
      description: 'Ingeniero en Telecomunicaciones con 20 años de experiencia en el sector.'
    },
    {
      name: 'Ing. María Rodríguez',
      position: 'CTO',
      description: 'Especialista en tecnologías inalámbricas y redes de alta velocidad.'
    },
    {
      name: 'Lic. Carlos Mendoza',
      position: 'Director Comercial',
      description: 'Experto en desarrollo de mercados y estrategias comerciales.'
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 section-bg">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Quiénes Somos
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              Conocé la historia de VeloxNet y nuestro compromiso con la conectividad argentina
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nuestra Historia
              </h2>
            </div>
            
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="text-xl leading-relaxed mb-6">
                VeloxNet nació en 2018 con una misión clara: llevar internet de alta velocidad 
                a todos los rincones de Argentina. Fundada por un equipo de ingenieros apasionados 
                por las telecomunicaciones, nuestra empresa surgió de la necesidad de brindar 
                soluciones de conectividad innovadoras en un país con desafíos geográficos únicos.
              </p>
              
              <p className="text-xl leading-relaxed mb-6">
                Desde nuestros humildes comienzos con una sola torre de transmisión en Buenos Aires, 
                hemos crecido hasta convertirnos en el proveedor líder de internet vía radio en Argentina. 
                Nuestro enfoque en la innovación tecnológica y el servicio al cliente nos ha permitido 
                conectar a más de 100,000 hogares y empresas en todo el país.
              </p>
              
              <p className="text-xl leading-relaxed">
                Hoy, VeloxNet continúa expandiendo su red y mejorando sus servicios, siempre con 
                el objetivo de democratizar el acceso a internet de calidad y contribuir al 
                desarrollo digital de Argentina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestros Pilares
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los valores que guían nuestro trabajo y definen nuestra identidad
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg h-full">
                <CardContent className="p-8 text-center h-full flex flex-col">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-600 flex-grow">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              VeloxNet en Números
            </h2>
            <p className="text-xl text-blue-100">
              Nuestro crecimiento refleja la confianza de nuestros clientes
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-100 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestro Camino
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los hitos más importantes en la historia de VeloxNet
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start">
                    <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg z-10">
                      {milestone.year.slice(-2)}
                    </div>
                    <div className="ml-8 flex-grow">
                      <div className="bg-gray-50 p-6 rounded-lg hover-lift">
                        <div className="text-sm text-primary font-semibold mb-1">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los profesionales que hacen posible la excelencia en VeloxNet
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <div className="text-primary font-semibold mb-3">
                    {member.position}
                  </div>
                  <p className="text-gray-600 text-sm">
                    {member.description}
                  </p>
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
            Formá Parte de Nuestra Historia
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Únite a miles de argentinos que ya confían en VeloxNet para su conectividad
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
              onClick={() => onNavigate('internet')}
            >
              Ver Nuestros Servicios
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

