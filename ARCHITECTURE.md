# Architecture — Task Manager

## ER Diagram

```
┌─────────────────────┐
│ Project             │
├─────────────────────┤
│ id         Integer ││
│ name       String  ││
│ description Text    ││
│ status     String  ││
│ created_at DateTime││
│ updated_at DateTime││
│ user_id    Integer ││
└─────────────────────┘

┌─────────────────────┐
│ Task                │
├─────────────────────┤
│ id         Integer ││
│ title      String(255│
│ description Text    ││
│ is_complete Boolean ││
│ user_id    Integer ││
│ created_at DateTime││
│ updated_at DateTime││
└─────────────────────┘

┌─────────────────────┐
│ User                │
├─────────────────────┤
│ id         Integer ││
│ username   String(50││
│ password_hash String(│
│ email      String  ││
│ hashed_password Strin│
└─────────────────────┘

```

## Backend Architecture

```
FastAPI Application
├── Routing Layer (app/routes/)     → HTTP request handling
├── Service Layer (app/services/)   → Business logic
├── Model Layer (app/models/)       → Database ORM (SQLAlchemy)
├── Schema Layer (app/schemas/)     → Validation (Pydantic v2)
└── Database (app/database.py)      → Session management (SQLite)
```

## Design Patterns

- **Repository pattern**: services own DB queries, routes own HTTP logic
- **Dependency injection**: `get_db` session injected via FastAPI `Depends()`
- **Schema separation**: ORM models never exposed directly; Pydantic schemas serialize responses
- **JWT auth**: Bearer tokens validated via `oauth2_scheme` dependency
