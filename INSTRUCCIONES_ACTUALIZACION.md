# Instrucciones para Actualizaciones Futuras - VeloxNet

## Guía Paso a Paso para Modificaciones

### 1. Actualizar Contenido de Páginas

#### Modificar Textos y Contenido
**Ubicación**: `/veloxnet-site/src/pages/`

- **Home.jsx**: Página principal, planes, testimonios
- **InternetRadio.jsx**: Información técnica, cobertura
- **About.jsx**: Historia, misión, valores, equipo
- **Company.jsx**: Información institucional, certificaciones
- **Contact.jsx**: Formularios, información de contacto
- **Login.jsx**: Área de clientes, dashboard

**Proceso de actualización**:
1. Editar el archivo correspondiente
2. Ejecutar `npm run build` en `/veloxnet-site/`
3. Copiar archivos: `cp -r veloxnet-site/dist/* veloxnet-backend/src/static/`
4. Reiniciar el servidor Flask

#### Cambiar Imágenes
**Ubicación**: `/veloxnet-site/src/assets/`

**Archivos actuales**:
- `connectivity-global.jpg` - Imagen principal del hero
- `connectivity.jpg` - Imagen de conectividad
- `argentina-landscape1.jpg` - Paisaje argentino 1
- `argentina-landscape2.jpg` - Paisaje argentino 2

**Para cambiar imágenes**:
1. Reemplazar archivos en `/veloxnet-site/src/assets/`
2. Mantener los mismos nombres o actualizar referencias en CSS
3. Reconstruir el proyecto

#### Actualizar Estilos y Colores
**Ubicación**: `/veloxnet-site/src/App.css`

**Variables principales**:
```css
:root {
  --primary: oklch(0.4 0.15 220);    /* Azul principal */
  --accent: oklch(0.6 0.2 200);      /* Azul acento */
}
```

**Clases personalizadas**:
- `.hero-gradient` - Gradiente del hero
- `.glass-effect` - Efecto cristal
- `.hover-lift` - Efecto hover

### 2. Modificar Precios y Planes

#### Actualizar Precios
**Ubicación**: `/veloxnet-site/src/pages/Home.jsx`

**Buscar la sección `plans`**:
```javascript
const plans = [
  {
    name: 'Básico',
    speed: '25 Mbps',
    price: '$8.500',  // ← Cambiar aquí
    features: [...]
  },
  // ...
];
```

#### Agregar Nuevos Planes
1. Agregar objeto al array `plans`
2. Seguir la misma estructura
3. Reconstruir el proyecto

### 3. Gestión de Clientes y Base de Datos

#### Agregar Nuevos Clientes
**Ubicación**: `/veloxnet-backend/src/main.py`

**Función `create_sample_data()`**:
```python
# Crear nuevo cliente
client = Client(
    username='nuevo_usuario',
    email='nuevo@email.com',
    full_name='Nombre Completo',
    phone='+54 11 1234-5678',
    address='Dirección completa',
    plan='Familiar',  # Básico, Familiar, Premium
    status='Activo',
    install_date=date(2024, 1, 1)
)
client.set_password('contraseña')
```

#### Modificar Estructura de Base de Datos
**Ubicación**: `/veloxnet-backend/src/models/client.py`

**Para agregar campos**:
1. Agregar columna al modelo
2. Eliminar base de datos: `rm src/database/app.db`
3. Reiniciar servidor para recrear tablas

#### Gestionar Facturas
**Crear facturas manualmente**:
```python
invoice = Invoice(
    client_id=1,
    invoice_number='2024-03',
    amount=12900,
    due_date=date(2024, 3, 15),
    status='Pendiente',
    description='Mensalidad marzo 2024'
)
```

### 4. Configuración del Sistema

#### Cambiar Puerto del Servidor
**Ubicación**: `/veloxnet-backend/src/main.py`

**Línea final**:
```python
app.run(host='0.0.0.0', port=5000, debug=True)  # ← Cambiar puerto aquí
```

#### Configurar Base de Datos Externa
**Para usar PostgreSQL o MySQL**:
1. Instalar driver: `pip install psycopg2` o `pip install pymysql`
2. Cambiar URI en `main.py`:
```python
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://user:pass@localhost/veloxnet'
```

#### Configurar Email Real
**Ubicación**: `/veloxnet-backend/src/routes/contact.py`

**Función `submit_contact()`**:
```python
# Configurar SMTP
smtp_server = smtplib.SMTP('smtp.gmail.com', 587)
smtp_server.starttls()
smtp_server.login('tu_email@gmail.com', 'tu_contraseña')
```

### 5. Personalización Avanzada

#### Agregar Nuevas Páginas
1. **Frontend**: Crear archivo en `/veloxnet-site/src/pages/`
2. **Navegación**: Agregar en `/veloxnet-site/src/components/Header.jsx`
3. **Routing**: Actualizar en `/veloxnet-site/src/App.jsx`

**Ejemplo de nueva página**:
```javascript
// src/pages/Servicios.jsx
import React from 'react';

const Servicios = ({ onNavigate }) => {
  return (
    <div className="min-h-screen pt-16">
      <h1>Nuestros Servicios</h1>
      {/* Contenido de la página */}
    </div>
  );
};

export default Servicios;
```

#### Agregar Nuevas APIs
**Ubicación**: `/veloxnet-backend/src/routes/`

**Crear nuevo archivo de rutas**:
```python
# src/routes/servicios.py
from flask import Blueprint, jsonify

servicios_bp = Blueprint('servicios', __name__)

@servicios_bp.route('/servicios', methods=['GET'])
def get_servicios():
    return jsonify({'servicios': []})
```

**Registrar en `main.py`**:
```python
from src.routes.servicios import servicios_bp
app.register_blueprint(servicios_bp, url_prefix='/api')
```

### 6. Optimización y Rendimiento

#### Optimizar Imágenes
1. Comprimir imágenes antes de agregar
2. Usar formatos modernos (WebP)
3. Implementar lazy loading si es necesario

#### Mejorar SEO
1. Agregar meta tags en `index.html`
2. Implementar React Helmet para meta dinámicos
3. Agregar sitemap.xml

#### Configurar Cache
**Para producción**:
```python
from flask_caching import Cache

cache = Cache(app, config={'CACHE_TYPE': 'simple'})

@cache.cached(timeout=300)
def cached_function():
    return expensive_operation()
```

### 7. Deployment y Producción

#### Preparar para Producción
1. **Frontend**:
```bash
cd veloxnet-site
npm run build
```

2. **Backend**:
```bash
cd veloxnet-backend
pip freeze > requirements.txt
```

3. **Integración**:
```bash
cp -r veloxnet-site/dist/* veloxnet-backend/src/static/
```

#### Variables de Entorno
**Crear archivo `.env`**:
```
SECRET_KEY=tu_clave_secreta_super_segura
DATABASE_URL=sqlite:///app.db
FLASK_ENV=production
```

#### Servidor de Producción
**Usar Gunicorn**:
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 src.main:app
```

### 8. Backup y Mantenimiento

#### Backup Regular
**Archivos importantes**:
- Base de datos: `/veloxnet-backend/src/database/app.db`
- Configuración: `/veloxnet-backend/src/main.py`
- Código fuente completo

**Script de backup**:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
tar -czf backup_veloxnet_$DATE.tar.gz veloxnet-site/ veloxnet-backend/
```

#### Monitoreo
**Logs importantes**:
- Errores de Flask
- Accesos a la base de datos
- Intentos de login fallidos

#### Actualizaciones de Seguridad
1. Actualizar dependencias regularmente
2. Revisar logs de seguridad
3. Cambiar claves secretas periódicamente

### 9. Solución de Problemas Comunes

#### Error: "Module not found"
**Solución**: Verificar que el entorno virtual esté activado
```bash
source venv/bin/activate
pip install -r requirements.txt
```

#### Error: "Database locked"
**Solución**: Cerrar todas las conexiones y reiniciar
```bash
rm src/database/app.db
python src/main.py
```

#### Error: "CORS policy"
**Solución**: Verificar configuración CORS en `main.py`
```python
CORS(app, supports_credentials=True)
```

#### Sitio no carga después de cambios
**Solución**: Reconstruir y copiar archivos
```bash
cd veloxnet-site && npm run build
cp -r dist/* ../veloxnet-backend/src/static/
```

### 10. Contacto y Soporte

Para problemas técnicos complejos:
1. Revisar logs de error
2. Verificar configuración de base de datos
3. Comprobar permisos de archivos
4. Revisar documentación de Flask y React

**Archivos de configuración críticos**:
- `/veloxnet-backend/src/main.py` - Configuración principal
- `/veloxnet-site/package.json` - Dependencias frontend
- `/veloxnet-backend/requirements.txt` - Dependencias backend

---

**Importante**: Siempre hacer backup antes de realizar cambios importantes y probar en entorno de desarrollo antes de aplicar en producción.

