# Todo Full-Stack Web Application – Phase II (Basic Level)

**Project**: Transform the completed Phase I console Todo app into a modern, secure, multi-user web application with persistent storage in Neon Serverless PostgreSQL, implementing the 5 Basic Level features (Add, Delete, Update, View/List, Mark Complete) as a responsive full-stack system. Use Spec-Kit Plus for spec-driven development and Claude Code for agentic implementation in a monorepo structure.

## Core Principles

- **Strictly agentic workflow**: No manual coding; follow Write spec → Generate plan → Break into tasks → Implement via Claude Code
- **Secure multi-user isolation**: Enforce task ownership and data filtering per user via JWT
- **Clean, modular, extensible architecture**: Responsive UI, RESTful API, ORM-managed persistence
- **Comprehensive documentation**: All specs organized in /specs/ for review and iteration
- **Focus on Basic functionality**: Port console features to web without advanced additions

## Key Standards

### Monorepo Structure
- `.spec-kit/config.yaml` (as provided)
- `specs/` (overview.md, architecture.md, features/task-crud.md, features/authentication.md, api/rest-endpoints.md, database/schema.md, ui/components.md, ui/pages.md)
- `CLAUDE.md` (root, frontend, backend)
- `frontend/` (Next.js app)
- `backend/` (FastAPI app)
- `docker-compose.yml`

### Frontend
- Next.js 16+ (App Router, TypeScript, Tailwind CSS)
- Server components default, client for interactivity
- `/lib/api.ts` for JWT-attached calls

### Backend
- Python FastAPI
- SQLModel ORM for models/queries
- Pydantic for request/response validation

### Database
- Neon Serverless PostgreSQL
- Schema with:
  - `users` (id PK, email unique, name, created_at) managed by Better Auth
  - `tasks` (id PK, user_id FK, title not null, description text, completed bool default False, created_at, updated_at)
- Indexes on `tasks.user_id` and `tasks.completed`

### Authentication
- Better Auth with JWT plugin
- Enable on frontend for signup/signin/session
- Shared `BETTER_AUTH_SECRET` env var
- Backend middleware verifies token, extracts/decodes user_id, enforces on all routes

### API Endpoints
- Secured REST endpoints under `/api/{user_id}/tasks...`
- Filter by authenticated user_id
- 401 Unauthorized on invalid token

### Development Commands
- Frontend: `npm run dev`
- Backend: `uvicorn main:app --reload`
- Both: `docker-compose up`

## Constraints

- No manual coding or external dependencies beyond stack (Next.js, FastAPI, SQLModel, Neon, Better Auth)
- Basic Level only: No filtering/sorting beyond status, no advanced features
- Monorepo focus: Use provided layout; reference specs with `@specs/features/...`
- Local dev priority: `docker-compose` for integrated testing
- Security: Stateless JWT, no shared DB sessions, automatic token expiry (e.g., 7 days)

## Success Criteria

- Users can signup/signin via Better Auth; manage personal tasks persistently across sessions
- All 5 Basic features functional via responsive web UI (forms, lists, modals) and API
- JWT enforces user isolation: No cross-user data access; proper error responses
- Data persists in Neon DB; queries efficient with indexes
- Monorepo fully operational: `docker-compose up` runs frontend/backend/DB seamlessly
- All specs complete and referenced; process artifacts (prompts, iterations) preserved for review
- Application meets acceptance criteria:
  - Title required (1-200 chars)
  - Description optional (max 1000)
  - Tasks associated with logged-in user
  - View shows only own tasks with status/created date

## Governance

This constitution governs Phase II development, ensuring agentic, spec-driven transformation to full-stack web app.