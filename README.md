# my-app

A full-stack React application built with React Router v7 and Vite+.

## Stack

- **Runtime/Toolchain:** Vite+ (`vp`) with pnpm
- **Framework:** React 19 + TypeScript + React Router v7
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Backend:** Convex
- **Data fetching:** TanStack Query
- **Validation:** Zod
- **Forms:** React Hook Form

## Getting Started

Install dependencies:

```bash
vp install
```

Start the development server:

```bash
vp dev
```

Your application will be available at `http://localhost:5173`.

## Development

```bash
vp check    # format, lint, and typecheck
vp test     # run tests
```

> **Note:** Always use `vp` commands, not pnpm/npm directly. See [AGENTS.md](./AGENTS.md) for the full command reference.

## Building for Production

```bash
vp build
```

The build output:

```
build/
├── client/    # Static assets
└── server/    # Server-side code
```

## Deployment

### Docker

```bash
docker build -t my-app .
docker run -p 3000:3000 my-app
```

### Node

Deploy the output of `vp build` to any Node.js hosting platform. The built-in app server is production-ready.
