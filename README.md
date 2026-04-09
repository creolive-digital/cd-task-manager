# Task Manager

A full-stack task management application with a web frontend and mobile app, built on a clean architecture backend.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend API | ASP.NET Core 10, Entity Framework Core, SQL Server |
| Web Frontend | Angular 21, Angular Material, TypeScript |
| Mobile App | Expo (React Native), React Native Paper, TypeScript |
| Auth | JWT Bearer tokens, BCrypt |
| Push Notifications | Firebase Cloud Messaging (FCM) |
| Deployment | Docker Compose, Nginx, Ubuntu VPS |

## Architecture

### Backend — 4-Project Clean Architecture

```
TaskManager.Application   → Domain models, DTOs, interfaces (no dependencies)
TaskManager.Infrastructure → EF Core DbContext, repository implementations
TaskManager.Services       → Business logic, depends on Application only
TaskManager.API            → Controllers, DI wiring, HTTP presentation layer
```

### Web (`web2/`) — 4-Layer Angular Architecture

```
core/domain/   → TypeScript interfaces
core/data/     → HTTP-only Angular services (Observables)
core/state/    → Signal-based facades (state + business logic)
features/      → Lazy-loaded standalone components
```

### Mobile (`mobile/`) — 4-Layer React Native Architecture

```
src/domain/    → TypeScript interfaces (mirrors web)
src/api/       → Axios HTTP services
src/store/     → Zustand stores (state + business logic)
src/screens/   → Feature screens per tab
```

## Features

- Task CRUD with status, priority, assignee, due date
- Kanban board (Todo → In Progress → Review → Done)
- Project management with client and team association
- User and team management with roles (Admin, ProjectManager, Member)
- Client management
- Real-time push notifications via Firebase FCM
- JWT authentication with persistent sessions

## Getting Started

### Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/)
- [SQL Server](https://www.microsoft.com/en-us/sql-server) (or Docker)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (for mobile)

### Backend

1. Copy and configure the settings file:
   ```bash
   cp backend/TaskManager.API/appsettings.example.json backend/TaskManager.API/appsettings.json
   ```
   Fill in `ConnectionStrings:DefaultConnection`, `Jwt:Key`, `Jwt:Issuer`, `Jwt:Audience`.

2. Build and run:
   ```bash
   cd backend
   dotnet build TaskManager.slnx
   cd TaskManager.API && dotnet run
   ```
   API runs at `http://localhost:5092`. Database migrations apply automatically on startup.

### Web Frontend

```bash
cd web2
npm install
npm start
```
App runs at `http://localhost:4200`. Set the backend URL in `src/environments/environment.ts`.

### Mobile App

```bash
cd mobile
npm install
npm start        # Start Expo dev server
```
Scan the QR code with the [Expo Go](https://expo.dev/go) app on your device.

> Set your machine's local IP in `mobile/src/api/client.ts` when testing on a physical device.

### Docker (Production)

```bash
docker-compose up -d
```
Runs the API, Angular app, and SQL Server behind an Nginx reverse proxy.

## Project Structure

```
├── backend/
│   ├── TaskManager.slnx
│   ├── TaskManager.API/
│   ├── TaskManager.Application/
│   ├── TaskManager.Infrastructure/
│   └── TaskManager.Services/
├── web2/                  # Angular frontend
├── mobile/                # Expo React Native app
└── docs/                  # Architecture diagrams, PRD
```

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
