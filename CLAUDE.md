# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Full-stack task management application with an **ASP.NET Core 10 Web API** backend, an **Angular 21** web frontend, and an **Expo (React Native)** mobile app. Features include task/project CRUD, Kanban board, timeline, user/client/team management, and push notifications via Firebase FCM.

## Commands

### Backend (`backend/`)

```bash
dotnet build TaskManager.slnx                          # Build the full solution
cd TaskManager.API && dotnet run                       # Run API (HTTP: localhost:5092, HTTPS: localhost:7114)
dotnet ef migrations add <Name> --project TaskManager.Infrastructure --startup-project TaskManager.API
dotnet ef database update       --project TaskManager.Infrastructure --startup-project TaskManager.API
```

Database migrations run automatically on startup via `db.Database.Migrate()` in `Program.cs`.

### Mobile (`mobile/`)

```bash
cd mobile
npm start            # Start Expo dev server (scan QR with Expo Go app)
npm run android      # Launch on Android emulator
npm run ios          # Launch on iOS simulator (macOS only)
```

### Frontend (`web2/`)

```bash
npm start             # Dev server at http://localhost:4200
npm run build         # Production build → dist/
npm run watch         # Dev build in watch mode
npm test              # Run unit tests (Vitest)
```

## Architecture

### Backend (`backend/TaskManager.slnx` — 4 projects)

```
TaskManager.API  →  TaskManager.Services  →  TaskManager.Application  ←  TaskManager.Infrastructure
       ↑__________________________↑__________________________↑
```

**`TaskManager.Application`** — Pure contracts, no external dependencies.
- `Models/` — All EF entities (User, Team, Client, Project, TaskItem, Category, Comment, Notification, Reminder)
- `DTOs/` — Request/response objects per domain (Auth/, Task/, Project/, Client/, Team/, User/)
- `Interfaces/Services/` — `IAuthService`, `IClientService`, `IProjectService`, `ITaskService`, `ITeamService`, `IUserService`, `INotificationService`
- `Interfaces/Repositories/` — `IClientRepository`, `IProjectRepository`, `ITaskRepository`, `ITeamRepository`, `IUserRepository`, `INotificationRepository`

**`TaskManager.Infrastructure`** — Data access. References Application only.
- `Data/AppDbContext.cs` — EF Core DbContext with 9 DbSets and model configuration
- `Repositories/` — Implements all `IXxxRepository` interfaces; all EF queries live here

**`TaskManager.Services`** — Business logic. References Application only (not Infrastructure).
- `AuthService`, `ClientService`, `ProjectService`, `TaskService`, `TeamService`, `UserService`, `NotificationService`
- `Helpers/JwtHelper.cs` — Token generation (24-hour expiry)
- `TaskService` triggers a notification via `INotificationService` when a task is assigned to someone else
- `NotificationService` persists the notification then optionally sends Firebase FCM push

**`TaskManager.API`** — Presentation. References all three projects; wires up DI in `Program.cs`.
- `Controllers/` — HTTP routing, `[Authorize]`/`[Authorize(Roles=...)]` attributes, delegates entirely to service interfaces

Key entity relationships: Users → Teams → Projects → Tasks → Comments/Reminders; Projects → Clients.

`TaskItem.Status`: `Todo | InProgress | Review | Done`  
`TaskItem.Priority`: `Low | Medium | High | Critical`  
`User.Role`: `Admin | ProjectManager | Member`

### Frontend (`web2/src/app/` — 4-layer architecture)

```
Features (Presentation) → State/Facades (Logic) → Data (HTTP) → Domain (Models)
```

Standalone Angular components, no NgModules. Feature routes are lazy-loaded.

**`core/domain/`** — Pure TypeScript interfaces: `User`, `Team`, `Client`, `Project`, `TaskItem`, `TaskFilters`, `Comment`, `Notification`, `AuthResponse`, `Category`. No Angular dependencies.

**`core/data/`** — HTTP-only services (return Observables, no state): `AuthApiService`, `TaskApiService`, `ProjectApiService`, `ClientApiService`, `UserApiService`, `NotificationApiService`.

**`core/state/`** — Facade services (Signals state + business logic): `AuthFacade`, `TaskFacade`, `ProjectFacade`, `ClientFacade`, `UserFacade`, `NotificationFacade`. Components inject facades only — never data services directly.
- Facades expose `signal<T[]>([])` for lists and `signal(false)` for loading state
- `loadAll()` triggers HTTP and updates signals; mutations return Observables and refresh state via `tap`
- `TaskFacade` has separate `currentTask` / `currentTaskLoading` signals for the detail view

**`core/guards/auth.guard.ts`** — Checks `AuthFacade.isLoggedIn()`, redirects to `/login`  
**`core/interceptors/auth.interceptor.ts`** — Injects `Authorization: Bearer` using `AuthFacade.getToken()`

**`shared/utils/style.utils.ts`** — Shared pure functions: `getPriorityClass`, `getStatusClass`, `getProjectStatusClass`, `getRoleClass`, `getInitials`, `isOverdue`. Imported by components instead of duplicating the maps.

**`shared/layout/`** — App shell (nav + sidebar). Injects `AuthFacade` + `NotificationFacade`.

### Mobile (`mobile/src/` — 4-layer architecture mirrors Angular)

```
domain/     → TypeScript interfaces (same models as web2/core/domain)
api/        → Axios HTTP services (auth, task, project, notification, user)
store/      → Zustand stores (= Angular facades): useAuthStore, useTaskStore, useProjectStore, useNotificationStore
screens/    → Feature screens per tab (auth, dashboard, tasks, projects, kanban, notifications)
components/ → Shared UI: PriorityChip, StatusChip
navigation/ → React Navigation (RootStack → AuthStack | MainTab → TaskStack)
```

**State pattern**: Zustand stores expose `loadAll()`, `create()`, `updateStatus()`, `remove()` — same responsibilities as Angular facades. `useAuthStore` persists token in `expo-secure-store`.

**Navigation**: Bottom tab navigator with 5 tabs (Dashboard, Tasks, Kanban, Projects, Notifications). Task tab is a nested stack for list → detail. Auth/Main split driven by `token` presence in `useAuthStore`.

**UI**: React Native Paper (Material Design 3). `PriorityChip` and `StatusChip` share the same color maps as `shared/utils/style.utils.ts` in the web app.

**`features/`** — Lazy-loaded feature areas: auth, dashboard, tasks, projects, kanban, clients, users, notifications. Components bind to facade signals directly as component properties so templates are unchanged.

### API Base URL

The frontend uses `environment.apiUrl` (defined in `src/environments/`). In development this is `http://localhost:5000/api`, but the backend's default HTTP port is `5092`. Align these if running locally without a proxy.

### Auth Flow

1. Login → `POST /api/auth/login` → receives JWT
2. Token stored client-side; injected by `auth.interceptor.ts` into all subsequent requests
3. `auth.guard.ts` checks token presence before activating protected routes
4. Backend validates issuer, audience, lifetime, and signing key on every request

### Deployment (Docker Compose)

Three containers behind Nginx reverse proxy on an Ubuntu VPS:
- Angular (Nginx, port 4200)
- ASP.NET Core API (port 5000)
- MSSQL Server (port 1433)

See `docs/architecture.md` for full diagrams and `docs/prd.md` for feature requirements.

## Key Configuration

**Backend** — `backend/appsettings.json` must have:
- `ConnectionStrings:DefaultConnection` — SQL Server connection string
- `Jwt:Key`, `Jwt:Issuer`, `Jwt:Audience`
- `Firebase:CredentialPath` — path to `firebase-credentials.json` (optional, for push notifications)

**Frontend** — `web2/src/environments/environment.ts` sets `apiUrl` for the backend.
