# Documentación del Sitio Web VeloxNet

## Descripción del Proyecto

Este proyecto consiste en un sitio web completo para VeloxNet, un proveedor de internet vía radio en Argentina. El sitio incluye:

- **Frontend**: Aplicación React moderna y responsiva
- **Backend**: API REST desarrollada en Flask
- **Base de Datos**: SQLite para almacenamiento de datos
- **Sistema de Autenticación**: Login seguro para clientes
- **Sistema de Pagos**: Simulación de procesamiento de pagos y generación de recibos

## Estructura del Proyecto

```
/home/ubuntu/
├── veloxnet-site/          # Frontend React
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/         # Páginas del sitio
│   │   ├── assets/        # Imágenes y recursos
│   │   └── App.jsx        # Componente principal
│   ├── dist/              # Build de producción
│   └── package.json       # Dependencias del frontend
│
└── veloxnet-backend/       # Backend Flask
    ├── src/
    │   ├── models/        # Modelos de base de datos
    │   ├── routes/        # Rutas de la API
    │   ├── static/        # Archivos estáticos (frontend compilado)
    │   └── main.py        # Archivo principal del servidor
    ├── venv/              # Entorno virtual Python
    └── requirements.txt   # Dependencias del backend
```

## Páginas del Sitio

### 1. **Inicio (Home)**
- Hero section con llamada a la acción
- Características principales de VeloxNet
- Planes de servicio con precios
- Testimonios de clientes
- Sección de llamada a la acción final

### 2. **Internet Vía Radio**
- Explicación detallada de la tecnología
- Especificaciones técnicas
- Ventajas del servicio
- Cobertura nacional
- Información sobre expansión

### 3. **Quiénes Somos**
- Historia de la empresa
- Misión, visión y valores
- Estadísticas de la empresa
- Línea de tiempo con hitos importantes
- Equipo directivo

### 4. **Empresa**
- Información institucional
- Diferenciales competitivos
- Certificaciones y licencias
- Responsabilidad social
- Alianzas estratégicas

### 5. **Contacto**
- Formulario de contacto
- Información de contacto
- Departamentos especializados
- Oficinas en diferentes ciudades
- Preguntas frecuentes

### 6. **Área de Clientes**
- Sistema de login seguro
- Dashboard del cliente
- Estado del servicio
- Gestión de pagos
- Historial de facturas
- Descarga de recibos
- Información personal
- Soporte rápido

## Funcionalidades del Backend

### Autenticación
- **POST /api/auth/login**: Login de clientes
- **POST /api/auth/logout**: Logout de clientes
- **GET /api/auth/me**: Obtener datos del cliente logado
- **GET /api/auth/check-session**: Verificar sesión activa

### Gestión de Clientes
- **GET /api/client/dashboard**: Dashboard del cliente
- **GET /api/client/invoices**: Listar facturas
- **GET /api/client/invoices/{id}**: Obtener factura específica
- **POST /api/client/invoices/{id}/pay**: Procesar pago
- **GET /api/client/invoices/{id}/receipt**: Generar recibo
- **GET /api/client/profile**: Obtener perfil
- **PUT /api/client/profile**: Actualizar perfil

### Contacto
- **POST /api/contact**: Enviar formulario de contacto
- **POST /api/quote**: Solicitar presupuesto
- **POST /api/coverage-check**: Verificar cobertura
- **POST /api/newsletter**: Suscribirse al newsletter

## Base de Datos

### Tablas Principales

#### Client
- `id`: ID único del cliente
- `username`: Nombre de usuario
- `email`: Email del cliente
- `password_hash`: Contraseña encriptada
- `full_name`: Nombre completo
- `phone`: Teléfono
- `address`: Dirección
- `plan`: Plan contratado
- `status`: Estado del servicio
- `install_date`: Fecha de instalación
- `created_at`: Fecha de creación
- `updated_at`: Fecha de actualización

#### Invoice
- `id`: ID único de la factura
- `client_id`: ID del cliente (FK)
- `invoice_number`: Número de factura
- `amount`: Monto
- `due_date`: Fecha de vencimiento
- `paid_date`: Fecha de pago
- `status`: Estado (Pendiente/Pagada/Vencida)
- `description`: Descripción
- `created_at`: Fecha de creación

#### Payment
- `id`: ID único del pago
- `invoice_id`: ID de la factura (FK)
- `amount`: Monto pagado
- `payment_method`: Método de pago
- `transaction_id`: ID de transacción
- `payment_date`: Fecha de pago
- `status`: Estado del pago
- `created_at`: Fecha de creación

## Datos de Demostración

Para facilitar las pruebas, el sistema incluye datos de ejemplo:

**Cliente de Prueba:**
- Usuario: `demo`
- Email: `demo@veloxnet.com`
- Contraseña: `123456`
- Nombre: Juan Carlos Pérez
- Plan: Familiar 50 Mbps

**Facturas de Ejemplo:**
- 4 facturas pagadas (2023-10 a 2024-01)
- 1 factura pendiente (2024-02)

## Instalación y Configuración

### Requisitos Previos
- Node.js 20.x
- Python 3.11
- npm/pnpm

### Configuración del Frontend

```bash
cd veloxnet-site
npm install
npm run dev  # Para desarrollo
npm run build  # Para producción
```

### Configuración del Backend

```bash
cd veloxnet-backend
python -m venv venv
source venv/bin/activate  # En Linux/Mac
pip install -r requirements.txt
python src/main.py
```

### Integración Completa

Para ejecutar el sitio completo integrado:

1. Construir el frontend:
```bash
cd veloxnet-site
npm run build
```

2. Copiar archivos al backend:
```bash
cp -r veloxnet-site/dist/* veloxnet-backend/src/static/
```

3. Ejecutar el servidor Flask:
```bash
cd veloxnet-backend
source venv/bin/activate
python src/main.py
```

4. Acceder al sitio en: `http://localhost:5000`

## Características Técnicas

### Frontend (React)
- **Framework**: React 18 con Vite
- **Estilos**: Tailwind CSS + CSS personalizado
- **Componentes**: shadcn/ui
- **Iconos**: Lucide React
- **Navegación**: SPA (Single Page Application)
- **Responsive**: Diseño adaptable a móviles y desktop

### Backend (Flask)
- **Framework**: Flask 3.x
- **ORM**: SQLAlchemy
- **Base de Datos**: SQLite
- **Autenticación**: Sesiones Flask
- **CORS**: Configurado para desarrollo
- **API**: REST con respuestas JSON

### Seguridad
- Contraseñas encriptadas con Werkzeug
- Sesiones seguras con Flask
- Validación de datos en backend
- Protección CSRF implícita

## Funcionalidades Destacadas

### 1. **Sistema de Login Completo**
- Autenticación segura
- Sesiones persistentes
- Dashboard personalizado
- Logout seguro

### 2. **Gestión de Pagos**
- Visualización de facturas
- Procesamiento de pagos simulado
- Generación de recibos
- Historial completo

### 3. **Diseño Moderno**
- Interfaz atractiva y profesional
- Animaciones suaves
- Efectos visuales (glass effect, hover effects)
- Imágenes de alta calidad

### 4. **Responsive Design**
- Adaptable a todos los dispositivos
- Menú móvil funcional
- Grids responsivos
- Tipografía escalable

### 5. **Contenido en Español Argentino**
- Terminología local
- Precios en pesos argentinos
- Referencias geográficas argentinas
- Tono de comunicación apropiado

## Actualizaciones Futuras

### Sugerencias para Mejoras

1. **Integración de Pagos Real**
   - MercadoPago API
   - Tarjetas de crédito/débito
   - Transferencias bancarias

2. **Sistema de Tickets**
   - Soporte técnico
   - Seguimiento de consultas
   - Chat en vivo

3. **Panel de Administración**
   - Gestión de clientes
   - Generación de reportes
   - Configuración del sistema

4. **Notificaciones**
   - Email automático
   - SMS para pagos
   - Alertas de servicio

5. **Métricas y Analytics**
   - Google Analytics
   - Métricas de uso
   - Reportes de rendimiento

## Mantenimiento

### Archivos Importantes a Respaldar
- `/veloxnet-backend/src/database/app.db` - Base de datos
- `/veloxnet-backend/src/main.py` - Configuración principal
- `/veloxnet-site/src/` - Código fuente del frontend

### Logs y Monitoreo
- Flask ejecuta en modo debug para desarrollo
- Para producción, configurar logging apropiado
- Monitorear uso de base de datos

### Actualizaciones de Dependencias
- Revisar `package.json` para actualizaciones de npm
- Revisar `requirements.txt` para actualizaciones de pip
- Probar en entorno de desarrollo antes de producción

## Soporte y Contacto

Para consultas sobre el código o implementación:
- Revisar la documentación en línea
- Consultar los comentarios en el código
- Verificar los logs de error en caso de problemas

---

**Nota**: Este sitio web está completamente funcional y listo para uso en producción con las configuraciones apropiadas de servidor y base de datos.

