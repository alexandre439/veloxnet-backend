import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, Wifi, Shield, CreditCard, FileText, Phone, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  // Dados simulados do cliente
  const clientData = {
    name: 'Juan Carlos Pérez',
    plan: 'Familiar 50 Mbps',
    status: 'Activo',
    nextPayment: '15/02/2024',
    lastPayment: '15/01/2024',
    balance: '$0',
    address: 'Av. Rivadavia 1234, CABA',
    phone: '+54 11 1234-5678',
    email: 'juan.perez@email.com',
    installDate: '15/06/2023'
  };

  const invoices = [
    { id: '2024-01', date: '15/01/2024', amount: '$12.900', status: 'Pagada' },
    { id: '2023-12', date: '15/12/2023', amount: '$12.900', status: 'Pagada' },
    { id: '2023-11', date: '15/11/2023', amount: '$12.900', status: 'Pagada' },
    { id: '2023-10', date: '15/10/2023', amount: '$12.900', status: 'Pagada' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulação de login - em produção seria validado no backend
    if (loginData.username && loginData.password) {
      setIsLoggedIn(true);
    } else {
      alert('Por favor, complete todos los campos');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ username: '', password: '' });
  };

  const handlePayment = (invoiceId) => {
    alert(`Redirigiendo al sistema de pago para la factura ${invoiceId}`);
  };

  const downloadReceipt = (invoiceId) => {
    alert(`Descargando recibo de la factura ${invoiceId}`);
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen pt-16 bg-gray-50">
        {/* Header del Dashboard */}
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Bienvenido, {clientData.name}
                </h1>
                <p className="text-gray-600">Plan: {clientData.plan}</p>
              </div>
              <Button onClick={handleLogout} variant="outline">
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Panel Principal */}
            <div className="lg:col-span-2 space-y-6">
              {/* Estado del Servicio */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wifi className="w-5 h-5 mr-2 text-green-500" />
                    Estado del Servicio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-500">Activo</div>
                      <div className="text-sm text-gray-600">Estado</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">50 Mbps</div>
                      <div className="text-sm text-gray-600">Velocidad</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">99.9%</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Próximo Pago */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-primary" />
                    Próximo Pago
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-lg font-semibold">Vencimiento: {clientData.nextPayment}</div>
                      <div className="text-gray-600">Monto: $12.900</div>
                    </div>
                    <Button onClick={() => handlePayment('current')}>
                      Pagar Ahora
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Historial de Facturas */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    Historial de Facturas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {invoices.map((invoice) => (
                      <div key={invoice.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">Factura {invoice.id}</div>
                          <div className="text-sm text-gray-600">{invoice.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{invoice.amount}</div>
                          <div className="text-sm text-green-600">{invoice.status}</div>
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => downloadReceipt(invoice.id)}
                        >
                          Descargar
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Panel Lateral */}
            <div className="space-y-6">
              {/* Información Personal */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2 text-primary" />
                    Mi Información
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="text-sm text-gray-600">Nombre</div>
                    <div className="font-medium">{clientData.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Dirección</div>
                    <div className="font-medium">{clientData.address}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Teléfono</div>
                    <div className="font-medium">{clientData.phone}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Email</div>
                    <div className="font-medium">{clientData.email}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Cliente desde</div>
                    <div className="font-medium">{clientData.installDate}</div>
                  </div>
                </CardContent>
              </Card>

              {/* Soporte Rápido */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-primary" />
                    Soporte Rápido
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" variant="outline">
                    <Phone className="w-4 h-4 mr-2" />
                    Llamar Soporte
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Mail className="w-4 h-4 mr-2" />
                    Enviar Email
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Wifi className="w-4 h-4 mr-2" />
                    Test de Velocidad
                  </Button>
                </CardContent>
              </Card>

              {/* Notificaciones */}
              <Card>
                <CardHeader>
                  <CardTitle>Notificaciones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="p-2 bg-blue-50 rounded text-blue-800">
                      Mantenimiento programado: 20/02/2024
                    </div>
                    <div className="p-2 bg-green-50 rounded text-green-800">
                      Pago procesado exitosamente
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50 flex items-center justify-center">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wifi className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Área de Clientes</CardTitle>
              <p className="text-gray-600">Accedé a tu cuenta VeloxNet</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Usuario / Email
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      name="username"
                      value={loginData.username}
                      onChange={handleInputChange}
                      placeholder="Ingresá tu usuario o email"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={loginData.password}
                      onChange={handleInputChange}
                      placeholder="Ingresá tu contraseña"
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                    <span className="ml-2 text-sm text-gray-600">Recordarme</span>
                  </label>
                  <a href="#" className="text-sm text-primary hover:underline">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                
                <Button type="submit" className="w-full">
                  Iniciar Sesión
                </Button>
              </form>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  ¿No tenés cuenta?{' '}
                  <a href="#" className="text-primary hover:underline">
                    Contactanos para activar tu servicio
                  </a>
                </p>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-3">
                    ¿Necesitás ayuda?
                  </p>
                  <div className="flex justify-center space-x-4">
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4 mr-1" />
                      Llamar
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="w-4 h-4 mr-1" />
                      Email
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Demo Login Info */}
          <Card className="mt-6 bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Demo - Datos de Prueba</h3>
              <p className="text-sm text-blue-800">
                Para probar el sistema, ingresá cualquier usuario y contraseña.
                El sistema simulará el login de un cliente existente.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;

