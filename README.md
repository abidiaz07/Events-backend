# Events Management API

API RESTful para gestión de eventos con autenticación JWT y verificación de email.

## Descripción

Sistema backend completo para gestionar eventos y categorías. Implementa autenticación segura con JWT, verificación de email mediante Nodemailer, y una arquitectura en capas siguiendo las mejores prácticas.

## Tecnologías

- Node.js + Express
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- Bcrypt
- Nodemailer
- Dotenv

## Arquitectura

El proyecto sigue una arquitectura en capas:

```
src/
├── config/          - Configuración (DB, email, environment)
├── models/          - Modelos de Mongoose
├── repositories/    - Acceso a datos
├── services/        - Lógica de negocio
├── controllers/     - Manejo de request/response
├── routes/          - Definición de rutas
├── middleware/      - Autenticación
├── utils/           - Utilidades (CustomError)
└── server.js        - Punto de entrada
```

## Instalación

1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd backend
```

2. Instalar dependencias
```bash
npm install
```

3. Configurar variables de entorno

Copiar `.env.example` a `.env` y configurar:

```env
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/events-management
JWT_SECRET=tu_clave_secreta
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASSWORD=tu_app_password
EMAIL_FROM=noreply@events-management.com
FRONTEND_URL=http://localhost:5173
API_URL=http://localhost:5000
```

4. Iniciar servidor

Desarrollo:
```bash
npm run dev
```

Producción:
```bash
npm start
```

## Configuración de Email

Para Gmail:
1. Habilitar verificación en 2 pasos
2. Generar App Password en https://myaccount.google.com/apppasswords
3. Usar esa contraseña en EMAIL_PASSWORD

## Endpoints

### Autenticación

**Registro**
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123"
}
```

**Login**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}

Response:
{
  "ok": true,
  "data": {
    "user": { ... },
    "authorization_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Verificar Email**
```
GET /api/auth/verify-email/:verification_token
```
Redirige al frontend después de verificar.

### Categorías

**Listar categorías**
```
GET /api/categories
```

**Obtener categoría**
```
GET /api/categories/:id
```

**Crear categoría** (requiere autenticación)
```
POST /api/categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Tecnología",
  "description": "Eventos de tecnología",
  "color": "#3B82F6",
  "icon": "💻"
}
```

**Actualizar categoría** (requiere autenticación)
```
PUT /api/categories/:id
Authorization: Bearer <token>
```

**Eliminar categoría** (requiere autenticación)
```
DELETE /api/categories/:id
Authorization: Bearer <token>
```

### Eventos

**Listar eventos**
```
GET /api/events
```

**Obtener evento**
```
GET /api/events/:id
```

**Mis eventos organizados** (requiere autenticación)
```
GET /api/events/my-events
Authorization: Bearer <token>
```

**Crear evento** (requiere autenticación)
```
POST /api/events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Workshop de React",
  "description": "Aprende React desde cero",
  "category": "64abc123...",
  "startDate": "2024-12-15T10:00:00Z",
  "endDate": "2024-12-15T18:00:00Z",
  "location": "Auditorio Principal",
  "isOnline": false,
  "maxAttendees": 50,
  "price": 0
}
```

**Actualizar evento** (requiere autenticación)
```
PUT /api/events/:id
Authorization: Bearer <token>
```

**Eliminar evento** (requiere autenticación)
```
DELETE /api/events/:id
Authorization: Bearer <token>
```

**Registrarse en evento** (requiere autenticación)
```
POST /api/events/:id/register
Authorization: Bearer <token>
```

**Cancelar registro** (requiere autenticación)
```
DELETE /api/events/:id/register
Authorization: Bearer <token>
```

## Modelos de Datos

### User
```javascript
{
  name: String,
  email: String (único),
  password: String (hasheado),
  verified_email: Boolean,
  verification_token: String,
  active: Boolean,
  created_at: Date,
  modified_at: Date
}
```

### Category
```javascript
{
  name: String,
  description: String,
  color: String,
  icon: String,
  isActive: Boolean,
  createdBy: ObjectId (ref: User),
  created_at: Date,
  modified_at: Date
}
```

### Event
```javascript
{
  title: String,
  description: String,
  category: ObjectId (ref: Category),
  startDate: Date,
  endDate: Date,
  location: String,
  isOnline: Boolean,
  meetingUrl: String,
  maxAttendees: Number,
  currentAttendees: Number,
  price: Number,
  organizer: ObjectId (ref: User),
  attendees: [{
    user: ObjectId (ref: User),
    registeredAt: Date
  }],
  created_at: Date,
  modified_at: Date
}
```

## Seguridad

- Contraseñas hasheadas con bcrypt (10 rounds)
- JWT con expiración configurable
- Validación manual en controllers
- CORS configurado
- Variables de entorno para datos sensibles
- Middleware de autenticación en rutas protegidas

## Testing

Importar la colección de Postman incluida:
- Archivo: `Events_Management_API.postman_collection.json`

O usar cURL:

```bash
# Health check
curl http://localhost:5000/api/status

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

## Autor

Abigail Díaz

Trabajo Integrador Final - Programación Web - UTN
