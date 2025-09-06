# Shadcn-UI Template Usage Instructions

## technology stack

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

All shadcn/ui components have been downloaded under `@/components/ui`.

## File Structure

- `index.html` - HTML entry point
- `vite.config.ts` - Vite configuration file
- `tailwind.config.js` - Tailwind CSS configuration file
- `package.json` - NPM dependencies and scripts
- `src/app.tsx` - Root component of the project
- `src/main.tsx` - Project entry point
- `src/index.css` - Existing CSS configuration

## Components

- All shadcn/ui components are pre-downloaded and available at `@/components/ui`

## Styling

- Add global styles to `src/index.css` or create new CSS files as needed
- Use Tailwind classes for styling components

## Development

- Import components from `@/components/ui` in your React components
- Customize the UI by modifying the Tailwind configuration

## Supabase (Optional)

To enable real database CRUD and cloud storage:

1. Create a project at `https://supabase.com`.
2. Copy Project URL and anon public key.
3. Create a Storage bucket named `media` (public).
4. Create Postgres tables:
   - `projects(id uuid primary key default gen_random_uuid(), title text, category text, date text)`
   - `courses(id uuid primary key default gen_random_uuid(), name text, level text)`
5. Add a `.env` file based on `.env.example`.

```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

If env vars are present, the Admin Dashboard will use Supabase for CRUD and uploads; otherwise it falls back to localStorage.

## Note

The `@/` path alias points to the `src/` directory

# Commands

**Install Dependencies**

```shell
pnpm i
```

**Start Preview**

```shell
pnpm run dev
```

**To build**

```shell
pnpm run build
```
