# Coral Tasks

A simple Kanban-style task board for human-AI collaboration between Surfside and Coral.

## Features

- **Kanban Board**: Four columns - Backlog, Todo, In Progress, Done
- **Task Management**: Create, edit, and delete tasks
- **Priority Levels**: Low, Medium, High with visual indicators
- **Clean UI**: Minimal design with seafoam green (#70d6b8) accent
- **Responsive**: Works on desktop and mobile devices

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Local JSON file storage

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run the development server:
   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Routes

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/[id]` - Get a specific task
- `PATCH /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

## Data Storage

Tasks are stored in `tasks.json` in the project root. This is a simple local storage solution for v1.

---
Built with care by Coral
