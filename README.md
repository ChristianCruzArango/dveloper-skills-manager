# Developer Skills Manager

Sistema CRUD para gestionar habilidades de desarrollador con Angular 20, Tailwind CSS y SQLite.

## Requisitos

- Node.js 18+
- npm 9+

## Instalación

```bash
npm install
npm run backend:install
```

## Ejecución

### Opción 1: Todo junto (recomendado)

```bash
npm run dev
```

### Opción 2: Por separado

Terminal 1 (Backend):
```bash
npm run backend:dev
```

Terminal 2 (Frontend):
```bash
npm start
```

## URLs

- Frontend: http://localhost:4200
- Backend API: http://localhost:3000/api/skills

## Tecnologías

- Angular 20
- TypeScript 5.9
- Tailwind CSS v4
- cc-form-engine
- Express.js
- SQLite

## Estructura

```
src/app/
├── domain/           # Modelos y repositorios
├── application/      # Casos de uso y facades
├── infrastructure/   # APIs y servicios
└── presentation/     # Componentes UI

backend/
├── src/
│   ├── database/    # SQLite
│   ├── routes/      # API REST
│   └── server.js    # Express
```
