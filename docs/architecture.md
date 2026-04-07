# Architecture Document
## Task Manager — Internal Company Tool

**Version:** 1.0  
**Date:** April 2026

---

## 1. System Overview

```mermaid
graph TD
    A[👤 User - Browser] -->|HTTPS| B[Angular Web App]
    C[👤 User - Android] -->|HTTPS| D[Flutter Mobile App]
    B -->|REST API / JWT| E[ASP.NET Core Web API]
    D -->|REST API / JWT| E
    E -->|Entity Framework Core| F[(MSSQL Database)]
    E -->|Push Notifications| G[Firebase FCM]
    G -->|Push| D
    E -->|Email| H[SMTP Server]

    subgraph Ubuntu VPS - Contabo
        I[Nginx Reverse Proxy] --> B
        I --> E
        E
        F
    end
```

---

## 2. Application Layers

```mermaid
graph LR
    subgraph Frontend - Angular
        A1[Pages / Components]
        A2[Services - HTTP]
        A3[Auth Guard / Interceptor]
    end

    subgraph Backend - ASP.NET Core
        B1[Controllers]
        B2[Services / Business Logic]
        B3[Repositories]
        B4[Middleware - Auth / Logging]
    end

    subgraph Data Layer
        C1[Entity Framework Core]
        C2[(MSSQL)]
    end

    A1 --> A2 --> A3 --> B1
    B1 --> B2 --> B3 --> C1 --> C2
    B4 -.-> B1
```

---

## 3. Database Schema (ER Diagram)

```mermaid
erDiagram
    USERS {
        int Id PK
        string Name
        string Email
        string PasswordHash
        string Role
        int TeamId FK
        string AvatarUrl
        bool IsActive
        datetime CreatedAt
    }

    TEAMS {
        int Id PK
        string Name
        string Description
        datetime CreatedAt
    }

    CLIENTS {
        int Id PK
        string Name
        string Email
        string Phone
        string Address
        datetime CreatedAt
    }

    PROJECTS {
        int Id PK
        string Name
        string Description
        int ClientId FK
        int TeamId FK
        date StartDate
        date EndDate
        string Status
        datetime CreatedAt
    }

    CATEGORIES {
        int Id PK
        string Name
        string Color
    }

    TASKS {
        int Id PK
        string Title
        string Description
        int ProjectId FK
        int AssignedToId FK
        int CreatedById FK
        int CategoryId FK
        string Priority
        string Status
        date DueDate
        datetime CreatedAt
    }

    COMMENTS {
        int Id PK
        int TaskId FK
        int UserId FK
        string Content
        datetime CreatedAt
    }

    NOTIFICATIONS {
        int Id PK
        int UserId FK
        string Message
        string Type
        bool IsRead
        datetime CreatedAt
    }

    REMINDERS {
        int Id PK
        int TaskId FK
        int UserId FK
        datetime ReminderAt
        bool IsSent
    }

    TEAMS ||--o{ USERS : "has members"
    USERS ||--o{ TASKS : "assigned to"
    USERS ||--o{ COMMENTS : "writes"
    USERS ||--o{ NOTIFICATIONS : "receives"
    USERS ||--o{ REMINDERS : "sets"
    PROJECTS ||--o{ TASKS : "contains"
    TASKS ||--o{ COMMENTS : "has"
    TASKS ||--o{ REMINDERS : "has"
    CLIENTS ||--o{ PROJECTS : "owns"
    TEAMS ||--o{ PROJECTS : "works on"
    CATEGORIES ||--o{ TASKS : "labels"
```

---

## 4. Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Angular / Flutter
    participant API as ASP.NET Core API
    participant DB as MSSQL

    U->>FE: Enter email & password
    FE->>API: POST /api/auth/login
    API->>DB: Find user by email
    DB-->>API: Return user record
    API->>API: Verify password hash
    API-->>FE: Return JWT token
    FE->>FE: Store JWT in secure storage
    FE->>API: Subsequent requests with Bearer token
    API->>API: Validate JWT on each request
    API-->>FE: Return protected data
```

---

## 5. Task Creation Flow

```mermaid
sequenceDiagram
    participant PM as Project Manager
    participant FE as Angular Web
    participant API as ASP.NET Core API
    participant DB as MSSQL
    participant FCM as Firebase FCM
    participant MOB as Flutter Mobile

    PM->>FE: Fill task form & submit
    FE->>API: POST /api/tasks (JWT)
    API->>API: Validate & authorize
    API->>DB: Insert task record
    DB-->>API: Task created
    API->>DB: Create notification for assignee
    API->>FCM: Send push notification
    FCM-->>MOB: Push notification delivered
    API-->>FE: Return created task
    FE-->>PM: Show success message
```

---

## 6. Deployment Architecture

```mermaid
graph TD
    Internet -->|443 HTTPS| Nginx

    subgraph Contabo Ubuntu VPS
        Nginx -->|port 4200| WebContainer[Angular - Nginx Container]
        Nginx -->|port 5000| APIContainer[ASP.NET Core API Container]
        APIContainer -->|port 1433| DBContainer[(MSSQL Container)]
        APIContainer -->|FCM API| Firebase[Firebase Cloud Messaging]
    end

    subgraph Docker Compose
        WebContainer
        APIContainer
        DBContainer
    end

    LetsEncrypt[Let's Encrypt SSL] --> Nginx
```

---

## 7. Folder Structure

```
task-manager/
├── backend/                    # ASP.NET Core Web API
│   ├── Controllers/
│   │   ├── AuthController.cs
│   │   ├── TasksController.cs
│   │   ├── ProjectsController.cs
│   │   ├── UsersController.cs
│   │   └── ClientsController.cs
│   ├── Models/                 # EF Core entities
│   ├── DTOs/                   # Request/Response objects
│   ├── Services/               # Business logic
│   ├── Repositories/           # Data access layer
│   ├── Data/                   # DbContext, Migrations
│   ├── Middleware/             # JWT, error handling
│   └── Program.cs
│
├── web/                        # Angular App
│   └── src/app/
│       ├── core/               # Guards, interceptors, auth service
│       ├── shared/             # Reusable components, pipes, directives
│       └── features/
│           ├── auth/
│           ├── dashboard/
│           ├── tasks/
│           ├── projects/
│           ├── kanban/
│           ├── timeline/
│           ├── users/
│           ├── clients/
│           └── notifications/
│
├── mobile/                     # Flutter App
│   └── lib/
│       ├── core/               # API client, auth, local storage
│       ├── shared/             # Widgets, themes, constants
│       └── features/
│           ├── auth/
│           ├── dashboard/
│           ├── tasks/
│           ├── projects/
│           ├── kanban/
│           └── notifications/
│
├── docs/                       # Documentation
│   ├── prd.md
│   ├── prd.html
│   ├── architecture.md
│   └── architecture.html
│
└── deploy/                     # Deployment config
    ├── docker-compose.yml
    └── nginx.conf
```

---

## 8. API Endpoints Reference

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |
| POST | `/api/auth/refresh` | Refresh JWT token |
| POST | `/api/auth/forgot-password` | Send reset email |

### Tasks
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get tasks (with filters) |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| PATCH | `/api/tasks/{id}/status` | Update task status only |

### Projects
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Get all projects |
| POST | `/api/projects` | Create project |
| PUT | `/api/projects/{id}` | Update project |
| DELETE | `/api/projects/{id}` | Delete project |

### Users & Teams
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all users |
| PUT | `/api/users/{id}` | Update user |
| GET | `/api/teams` | Get all teams |
| POST | `/api/teams` | Create team |

### Clients
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/clients` | Get all clients |
| POST | `/api/clients` | Create client |
| PUT | `/api/clients/{id}` | Update client |

### Notifications
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notifications` | Get user notifications |
| PATCH | `/api/notifications/{id}/read` | Mark as read |
