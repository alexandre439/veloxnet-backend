# 🌐 VeloxNet - Sitio Web Completo

## 📋 Descripción

Sitio web completo para **VeloxNet**, proveedor de internet vía radio en Argentina. Incluye frontend moderno en React, backend en Flask, sistema de autenticación, gestión de pagos y área de clientes.

## ✨ Características Principales

- 🎨 **Diseño Moderno**: Interfaz atractiva y responsiva
- 🔐 **Sistema de Login**: Autenticación segura para clientes
- 💳 **Gestión de Pagos**: Procesamiento de pagos y generación de recibos
- 📱 **Responsive**: Adaptable a todos los dispositivos
- 🇦🇷 **Localizado**: Contenido en español argentino
- ⚡ **Alto Rendimiento**: Optimizado para velocidad

## 🏗️ Arquitectura

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Flask + SQLAlchemy + SQLite
- **Autenticación**: Sesiones Flask con contraseñas encriptadas
- **API**: REST con respuestas JSON

## 📁 Estructura del Proyecto

```
veloxnet_completo.tar.gz
├── veloxnet-site/              # Frontend React
│   ├── src/
│   │   ├── components/         # Componentes UI
│   │   ├── pages/             # Páginas del sitio
│   │   └── assets/            # Imágenes y recursos
│   └── dist/                  # Build de producción
│
├── veloxnet-backend/           # Backend Flask
│   ├── src/
│   │   ├── models/            # Modelos de BD
│   │   ├── routes/            # APIs REST
│   │   └── static/            # Frontend compilado
│   └── venv/                  # Entorno virtual
│
├── DOCUMENTACION_VELOXNET.md   # Documentación técnica completa
└── INSTRUCCIONES_ACTUALIZACION.md # Guía para futuras modificaciones
```

## 🚀 Instalación Rápida

### 1. Extraer Archivos
```bash
tar -xzf veloxnet_completo.tar.gz
cd veloxnet_completo/
```

### 2. Configurar Backend
```bash
cd veloxnet-backend
source venv/bin/activate
pip install -r requirements.txt
python src/main.py
```

### 3. Acceder al Sitio
Abrir navegador en: `http://localhost:5000`

## 🔑 Datos de Prueba

**Cliente Demo:**
- Usuario: `demo`
- Email: `demo@veloxnet.com`
- Contraseña: `123456`

## 📄 Páginas Incluidas

1. **🏠 Inicio**: Hero, características, planes, testimonios
2. **📡 Internet Vía Radio**: Tecnología, especificaciones, cobertura
3. **👥 Quiénes Somos**: Historia, misión, valores, equipo
4. **🏢 Empresa**: Información institucional, certificaciones
5. **📞 Contacto**: Formularios, información, FAQ
6. **👤 Área de Clientes**: Dashboard, pagos, facturas, perfil

## 🛠️ Funcionalidades del Sistema

### Frontend
- ✅ Navegación SPA fluida
- ✅ Diseño responsive
- ✅ Animaciones y efectos visuales
- ✅ Formularios interactivos
- ✅ Dashboard de cliente completo

### Backend
- ✅ API REST completa
- ✅ Autenticación segura
- ✅ Gestión de clientes
- ✅ Sistema de facturas
- ✅ Procesamiento de pagos
- ✅ Generación de recibos

## 🔧 Personalización

### Cambiar Contenido
Editar archivos en `/veloxnet-site/src/pages/` y reconstruir:
```bash
cd veloxnet-site
npm run build
cp -r dist/* ../veloxnet-backend/src/static/
```

### Modificar Estilos
Editar `/veloxnet-site/src/App.css` para colores y estilos personalizados.

### Agregar Clientes
Modificar función `create_sample_data()` en `/veloxnet-backend/src/main.py`.

## 📚 Documentación

- **📖 DOCUMENTACION_VELOXNET.md**: Documentación técnica completa
- **🔄 INSTRUCCIONES_ACTUALIZACION.md**: Guía paso a paso para modificaciones

## 🌟 Características Destacadas

### Diseño Visual
- 🎨 Paleta de colores moderna (azules y acentos)
- 🖼️ Imágenes de alta calidad de Argentina
- ✨ Efectos glass y hover
- 📱 Totalmente responsive

### Funcionalidad
- 🔐 Login seguro con sesiones
- 💰 Simulación de pagos completa
- 📄 Generación de recibos
- 📊 Dashboard con estadísticas
- 📧 Formularios de contacto

### Tecnología
- ⚡ React 18 con Vite (desarrollo rápido)
- 🎨 Tailwind CSS + shadcn/ui (componentes modernos)
- 🐍 Flask + SQLAlchemy (backend robusto)
- 🗄️ SQLite (base de datos integrada)

## 🚀 Deployment

### Desarrollo Local
```bash
# Backend
cd veloxnet-backend
source venv/bin/activate
python src/main.py

# Frontend (opcional, para desarrollo)
cd veloxnet-site
npm run dev
```

### Producción
El proyecto está listo para producción. El backend sirve el frontend compilado automáticamente.

## 📞 Soporte

Para consultas sobre implementación o modificaciones:
1. Revisar documentación incluida
2. Verificar logs de error
3. Consultar comentarios en el código

## 📝 Licencia

Proyecto desarrollado para VeloxNet. Todos los derechos reservados.

---

**🎯 Proyecto Completo y Funcional** - Listo para uso inmediato con todas las funcionalidades implementadas.

