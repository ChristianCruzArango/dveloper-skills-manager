# 🚀 Skills API Backend

Backend REST API con **Express.js** y **SQLite** para el Developer Skills Manager.

## 📦 Características

- ✅ **SQLite Database** - Base de datos ligera y sin configuración
- ✅ **REST API** - Endpoints CRUD completos
- ✅ **CORS** habilitado para desarrollo
- ✅ **Datos iniciales** - 4 skills precargadas
- ✅ **Timestamps automáticos** - createdAt y updatedAt

---

## 🛠️ Instalación

```bash
cd backend
npm install
```

---

## 🚀 Ejecución

### Modo Desarrollo (con auto-reload)
```bash
npm run dev
```

### Modo Producción
```bash
npm start
```

El servidor se ejecutará en: **http://localhost:3000**

---

## 📡 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Skills API is running"
}
```

---

### 2. Obtener todas las skills
```http
GET /api/skills
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Angular",
    "category": "frontend",
    "level": "advanced",
    "yearsOfExperience": 5,
    "description": "Framework frontend para aplicaciones web",
    "isActive": 1,
    "createdAt": "2025-01-22T10:30:00.000Z",
    "updatedAt": "2025-01-22T10:30:00.000Z"
  }
]
```

---

### 3. Obtener una skill por ID
```http
GET /api/skills/:id
```

**Parámetros:**
- `id` (number) - ID de la skill

**Response:**
```json
{
  "id": 1,
  "name": "Angular",
  "category": "frontend",
  "level": "advanced",
  "yearsOfExperience": 5,
  "description": "Framework frontend para aplicaciones web",
  "isActive": 1,
  "createdAt": "2025-01-22T10:30:00.000Z",
  "updatedAt": "2025-01-22T10:30:00.000Z"
}
```

---

### 4. Crear una nueva skill
```http
POST /api/skills
Content-Type: application/json
```

**Body:**
```json
{
  "name": "React",
  "category": "frontend",
  "level": "intermediate",
  "yearsOfExperience": 3,
  "description": "Biblioteca de JavaScript para construir interfaces de usuario"
}
```

**Response:** `201 Created`
```json
{
  "id": 5,
  "name": "React",
  "category": "frontend",
  "level": "intermediate",
  "yearsOfExperience": 3,
  "description": "Biblioteca de JavaScript para construir interfaces de usuario",
  "isActive": 1,
  "createdAt": "2025-01-22T11:00:00.000Z",
  "updatedAt": "2025-01-22T11:00:00.000Z"
}
```

---

### 5. Actualizar una skill
```http
PATCH /api/skills/:id
Content-Type: application/json
```

**Body:**
```json
{
  "name": "React",
  "category": "frontend",
  "level": "advanced",
  "yearsOfExperience": 4,
  "description": "Biblioteca de JavaScript para construir interfaces de usuario"
}
```

**Response:** `200 OK`
```json
{
  "id": 5,
  "name": "React",
  "category": "frontend",
  "level": "advanced",
  "yearsOfExperience": 4,
  "description": "Biblioteca de JavaScript para construir interfaces de usuario",
  "isActive": 1,
  "createdAt": "2025-01-22T11:00:00.000Z",
  "updatedAt": "2025-01-22T11:05:00.000Z"
}
```

---

### 6. Eliminar una skill
```http
DELETE /api/skills/:id
```

**Response:** `200 OK`
```json
{
  "message": "Skill eliminada correctamente"
}
```

---

## 🗄️ Estructura de la Base de Datos

### Tabla: `skills`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | INTEGER | Primary Key (auto-increment) |
| `name` | TEXT | Nombre de la skill (requerido) |
| `category` | TEXT | Categoría (frontend, backend, etc.) |
| `level` | TEXT | Nivel (beginner, intermediate, advanced, expert) |
| `yearsOfExperience` | INTEGER | Años de experiencia (default: 0) |
| `description` | TEXT | Descripción opcional |
| `isActive` | BOOLEAN | Estado activo (default: 1) |
| `createdAt` | TEXT | Fecha de creación (auto) |
| `updatedAt` | TEXT | Fecha de actualización (auto) |

---

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── database/
│   │   ├── db.js           # Configuración SQLite
│   │   └── skills.db       # Base de datos (generada automáticamente)
│   ├── routes/
│   │   └── skills.routes.js # Endpoints de skills
│   └── server.js           # Servidor Express
├── package.json
└── README.md
```

---

## 🔧 Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web minimalista
- **better-sqlite3** - Driver SQLite sincrónico y rápido
- **cors** - Middleware CORS
- **nodemon** - Auto-reload en desarrollo

---

## 📝 Notas

- La base de datos `skills.db` se crea automáticamente al iniciar el servidor
- Los datos iniciales se insertan solo si la tabla está vacía
- El puerto por defecto es `3000` (configurable con variable de entorno `PORT`)
- CORS está habilitado para permitir requests desde `http://localhost:4200` (frontend Angular)

---

## 🐛 Troubleshooting

### Error: Puerto 3000 ya en uso
```bash
# Encontrar el proceso
lsof -ti:3000

# Matar el proceso
kill -9 $(lsof -ti:3000)
```

### Resetear la base de datos
```bash
rm backend/src/database/skills.db
npm start  # Se creará nuevamente con datos iniciales
```

---

## 📄 Licencia

MIT
