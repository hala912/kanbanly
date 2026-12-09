# Kanbanly

A Trello-inspired collaborative Kanban board, built as a hands-on project to learn full-stack development end-to-end: auth, database design, permissions, realtime sync and API design, all owned rather than delegated to a platform.

## Features

- Sign up / log in with JWT auth (written from scratch)
- Create boards and invite other users by email
- Columns and cards: add, delete, edit
- Drag and drop to reorder cards inside a column (dnd-kit), saved to the database
- Realtime sync: when one member adds, deletes, edits or reorders, everyone else on the board sees it without refreshing (Socket.io)
- Online presence: see which board members are currently online

## Stack

**Frontend**

- React + TypeScript + Vite
- TanStack Query
- dnd-kit (drag and drop)
- Tailwind CSS v4
- lucide-react (icons)
- React Router
- socket.io-client

**Backend**

- Node.js + Express
- PostgreSQL (via `pg`, no ORM)
- JWT auth (`jsonwebtoken` + `bcrypt`)
- Socket.io

No third-party auth or BaaS: auth, permissions, realtime and data access are all handled manually.

## Why no Supabase

This project started on Supabase, then pivoted to a self-managed Express + PostgreSQL backend on purpose. The goal was to own the parts a BaaS usually handles automatically:

| Concern | Supabase | Kanbanly |
| --- | --- | --- |
| Auth | Built in | JWT signup / login / `verifyToken` middleware |
| Permissions | Row Level Security | Every board / column / card route checks `board_members` before touching data |
| Realtime | `postgres_changes` | Socket.io rooms, one per board (`board-<id>`) |
| Presence | `presence` channel | In-memory map of online users per room |

## How realtime works

1. When a board page opens, the client connects and joins the room `board-<boardId>`.
2. After a route writes to the database (add / delete / update / reorder), the server emits an event to that room.
3. Other clients receive the event and refetch the affected data through TanStack Query.
4. The server keeps a map of who is in each room and broadcasts the online list whenever someone joins or disconnects.

## Database schema

- `users`: id, email, password_hash, created_at
- `boards`: id, name, owner_id, created_at
- `board_members`: board_id, user_id, role (composite primary key)
- `columns`: id, board_id, title, position
- `cards`: id, column_id, title, description, position, created_at

All foreign keys cascade on delete. `position` columns support drag-and-drop ordering.

## Progress

- [x] Database schema + membership permission checks
- [x] Signup / login routes (JWT issuance) and `verifyToken` middleware
- [x] Frontend auth context
- [x] Boards page, create board, invite members
- [x] Columns and cards CRUD routes, connected to the frontend
- [x] Drag-and-drop reorder inside a column, persisted
- [x] Realtime updates via Socket.io
- [x] Presence (online indicator for board members)
- [ ] Presence avatars in the board header
- [ ] Conflict handling for simultaneous reorders
- [ ] Loading / empty / error states
- [ ] Deploy

## Current limitations

- Cards can be reordered inside a column, but not dragged between columns yet.
- Socket connections are not authenticated yet (REST routes are).

## Running locally

Requires Node.js and a local PostgreSQL instance.

Create `server/.env`:

```
DATABASE_URL=postgres://user:password@localhost:5432/kanbanly
JWT_SECRET=change-me
PORT=3000
```

Backend (port 3000):

```
cd server
npm install
npm run dev
```

Frontend (port 5173), from the repo root:

```
npm install
npm run dev
```

Both need to be running at the same time, so use two terminals.

### Local Postgres on Windows (Scoop)

```
cd $env:USERPROFILE
pg_ctl -D "$env:USERPROFILE\scoop\apps\postgresql\current\data" -l logfile start
psql -U postgres
```

Run `pg_ctl` from your home directory, not `C:\Windows\System32`, which fails with "Access is denied."