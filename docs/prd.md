# Product Requirements Document (PRD)
## Task Manager — Internal Company Tool

**Version:** 1.0  
**Date:** April 2026  
**Status:** Draft

---

## 1. Overview

### 1.1 Purpose
A web and mobile task management platform for internal company use, enabling multiple teams to manage projects, tasks, clients, and workflows in one place.

### 1.2 Goals
- Centralize task and project tracking across all teams
- Improve team collaboration and accountability
- Provide real-time notifications and reminders
- Offer both web (desktop) and mobile (Android) access

### 1.3 Out of Scope (v1)
- iOS support
- Third-party integrations (Slack, Google Calendar, etc.)
- Time tracking / billing
- Public-facing client portal
- AI-powered features

---

## 2. Users & Roles

| Role | Description |
|---|---|
| **Admin** | Full access — manages users, teams, clients, system settings |
| **Project Manager** | Creates/manages projects, assigns tasks, views all team activity |
| **Team Member** | Views and updates assigned tasks, adds comments |
| **Client** *(future)* | Read-only access to their project status |

---

## 3. Features & User Stories

### 3.1 Authentication
- **US-001** As a user, I can register with my email and password
- **US-002** As a user, I can log in and receive a JWT token
- **US-003** As a user, I remain logged in until I log out (token refresh)
- **US-004** As a user, I can reset my password via email

**Acceptance Criteria:**
- Passwords must be hashed (BCrypt)
- JWT tokens expire after 24 hours
- Failed login attempts are rate-limited

---

### 3.2 User Management
- **US-010** As an Admin, I can create, edit, and deactivate user accounts
- **US-011** As an Admin, I can assign roles to users
- **US-012** As an Admin, I can organize users into teams
- **US-013** As a user, I can update my profile (name, avatar, password)

---

### 3.3 Team Management
- **US-020** As an Admin, I can create and manage teams
- **US-021** As an Admin, I can add/remove members from a team
- **US-022** As a Project Manager, I can view all members in my team

---

### 3.4 Client Management
- **US-030** As an Admin/PM, I can create and manage client records
- **US-031** As an Admin/PM, I can link clients to projects
- **US-032** As an Admin/PM, I can view all projects for a specific client

---

### 3.5 Project Management
- **US-040** As a PM, I can create a project with name, description, start/end date, and status
- **US-041** As a PM, I can assign a team and client to a project
- **US-042** As a PM, I can track overall project progress (% complete)
- **US-043** As a PM, I can archive completed projects
- **US-044** As a Team Member, I can view projects I am assigned to

---

### 3.6 Task Management
- **US-050** As a user, I can create a task with title, description, due date, priority, and category
- **US-051** As a PM, I can assign a task to a team member
- **US-052** As a user, I can update the status of my tasks (To Do → In Progress → Review → Done)
- **US-053** As a user, I can set task priority (Low / Medium / High / Critical)
- **US-054** As a user, I can add comments to a task
- **US-055** As a user, I can attach files to a task
- **US-056** As a user, I can set a reminder for a task
- **US-057** As a PM, I can filter and search tasks by status, priority, assignee, and due date

---

### 3.7 Kanban Board
- **US-060** As a user, I can view tasks in a Kanban board grouped by status
- **US-061** As a user, I can drag and drop tasks between columns
- **US-062** As a PM, I can customize Kanban columns per project

---

### 3.8 Timeline View
- **US-070** As a PM, I can view tasks on a Gantt-style timeline
- **US-071** As a PM, I can see task dependencies and overlaps
- **US-072** As a user, I can filter the timeline by team member or category

---

### 3.9 Notifications
- **US-080** As a user, I receive in-app notifications when a task is assigned to me
- **US-081** As a user, I receive notifications when a task I own is updated or commented on
- **US-082** As a user, I receive push notifications on mobile (Android) for all the above
- **US-083** As a user, I can mark notifications as read
- **US-084** As a user, I can configure which notifications I receive

---

### 3.10 Reminders
- **US-090** As a user, I can set a reminder date/time for any task
- **US-091** As a user, I receive a push notification (mobile) or in-app alert (web) at reminder time

---

## 4. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Performance** | API response time < 500ms for standard requests |
| **Security** | JWT auth, HTTPS enforced, password hashing, role-based access control |
| **Availability** | 99% uptime target |
| **Scalability** | Support up to 200 concurrent users initially |
| **Mobile** | Android push notifications via Firebase FCM |
| **Deployment** | Docker containers on Ubuntu VPS |

---

## 5. Tech Stack Summary

| Layer | Technology |
|---|---|
| Web Frontend | Angular |
| Mobile | Flutter (Android) |
| Backend API | ASP.NET Core Web API |
| Database | MSSQL + Entity Framework Core |
| Authentication | JWT (email & password) |
| Push Notifications | Firebase Cloud Messaging (FCM) |
| Hosting | Contabo Ubuntu VPS (Docker + Nginx) |

---

## 6. Milestones

| Phase | Deliverable |
|---|---|
| Phase 1 | Backend API + Database + JWT Auth |
| Phase 2 | Web — Core features (Tasks, Projects, Users) |
| Phase 3 | Mobile — Core features + Push Notifications |
| Phase 4 | Advanced features (Kanban, Timeline, Reminders) |
| Phase 5 | Deployment + Testing |
