import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Headphones, Building } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    serviceType: 'residential'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se implementaría la lógica de envío del formulario
    console.log('Form submitted:', formData);
    alert('¡Gracias por tu consulta! Te contactaremos pronto.');
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      details: ['+54 11 1234-5678', '+54 800 VELOXNET'],
      description: 'Línea gratuita disponible 24/7'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@veloxnet.com.ar', 'soporte@veloxnet.com.ar'],
      description: 'Respuesta en menos de 2 horas'
    },
    {
      icon: MapPin,
      title: 'Oficina Central',
      details: ['Av. Corrientes 1234', 'Buenos Aires, Argentina'],
      description: 'Lunes a Viernes 9:00 - 18:00'
    },
    {
      icon: Clock,
      title: 'Horarios de Atención',
      details: ['Lun - Vie: 8:00 - 20:00', 'Sáb: 9:00 - 14:00'],
      description: 'Soporte técnico 24/7'
    }
  ];

  const departments = [
    {
      icon: MessageCircle,
      title: 'Ventas',
      description: 'Consultas sobre planes y contratación',
      contact: 'ventas@veloxnet.com.ar'
    },
    {
      icon: Headphones,
      title: 'Soporte Técnico',
      description: 'Asistencia técnica y resolución de problemas',
      contact: 'soporte@veloxnet.com.ar'
    },
    {
      icon: Building,
      title: 'Empresas',
      description: 'Soluciones corporativas y grandes cuentas',
      contact: 'empresas@veloxnet.com.ar'
    }
  ];

  const offices = [
    {
      city: 'Buenos Aires',
      address: 'Av. Corrientes 1234, CABA',
      phone: '+54 11 1234-5678',
      hours: 'Lun - Vie: 9:00 - 18:00'
    },
    {
      city: 'Córdoba',
      address: 'Av. Colón 567, Córdoba Capital',
      phone: '+54 351 123-4567',
      hours: 'Lun - Vie: 9:00 - 17:00'
    },
    {
      city: 'Rosario',
      address: 'San Martín 890, Rosario',
      phone: '+54 341 123-4567',
      hours: 'Lun - Vie: 9:00 - 17:00'
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-bg">
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Contactanos
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              Estamos aquí para ayudarte. Conectate con nosotros de la forma que prefieras
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Envianos tu Consulta
              </h2>
              <p className="text-gray-600 mb-8">
                Completá el formulario y te contactaremos en menos de 24 horas
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre Completo *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+54 11 1234-5678"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo de Servicio
                    </label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="residential">Residencial</option>
                      <option value="business">Empresarial</option>
                      <option value="support">Soporte Técnico</option>
                      <option value="other">Otro</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Asunto *
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="¿En qué podemos ayudarte?"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    placeholder="Contanos más detalles sobre tu consulta..."
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  Enviar Consulta
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Información de Contacto
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="hover-lift border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {info.title}
                          </h3>
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-gray-700 font-medium">
                              {detail}
                            </p>
                          ))}
                          <p className="text-sm text-gray-500 mt-1">
                            {info.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Departamentos Especializados
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Contactá directamente al área que mejor pueda ayudarte
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <dept.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {dept.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {dept.description}
                  </p>
                  <p className="text-primary font-medium">
                    {dept.contact}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestras Oficinas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Visitanos en cualquiera de nuestras oficinas comerciales
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">
                    {office.city}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <span className="text-gray-600">{office.address}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">{office.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">{office.hours}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Preguntas Frecuentes
              </h2>
              <p className="text-xl text-gray-600">
                Encontrá respuestas rápidas a las consultas más comunes
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    ¿Cuánto tiempo tarda la instalación?
                  </h3>
                  <p className="text-gray-600">
                    La instalación se realiza en menos de 24 horas desde la confirmación del servicio.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    ¿Qué velocidades están disponibles?
                  </h3>
                  <p className="text-gray-600">
                    Ofrecemos planes desde 25 Mbps hasta 100 Mbps, todos con velocidad simétrica.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    ¿Hay permanencia mínima?
                  </h3>
                  <p className="text-gray-600">
                    No exigimos permanencia mínima. Podés cancelar el servicio cuando quieras.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    ¿El clima afecta la conexión?
                  </h3>
                  <p className="text-gray-600">
                    Nuestra tecnología es resistente a condiciones climáticas adversas.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    ¿Incluye soporte técnico?
                  </h3>
                  <p className="text-gray-600">
                    Sí, todos nuestros planes incluyen soporte técnico 24/7 sin costo adicional.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    ¿Puedo cambiar de plan?
                  </h3>
                  <p className="text-gray-600">
                    Podés cambiar de plan en cualquier momento sin penalizaciones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            ¿Listo para Conectarte?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Nuestro equipo está esperando para brindarte la mejor experiencia de internet vía radio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100"
            >
              <Phone className="w-5 h-5 mr-2" />
              Llamar Ahora
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat Online
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

