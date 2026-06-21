# Movie Finder Megha

## Project Overview

Movie Finder Megha is a premium movie discovery app built with Next.js 15, TypeScript, the App Router, Tailwind CSS, and the TMDB API. It lets users browse popular movies, search by title with debounced updates, open detailed movie modals, and manage persisted favorites locally with `localStorage`.

## Features

- Responsive movie grid with poster, title, release year, and rating
- Debounced search with instant updates after typing stops
- Manual pagination with exactly 12 movies per page
- Accessible movie detail modal with poster, title, rating, release date, overview, and favorites
- LocalStorage-backed favorites with add, remove, toggle, and restore-after-refresh behavior
- Loading, error, and empty states

## Tech Stack

- Next.js 15+
- TypeScript strict mode
- App Router
- Tailwind CSS
- TMDB API
- LocalStorage

## Folder Structure

```text
src/
  app/
    page.tsx
    layout.tsx
    globals.css
    movie/[id]/page.tsx
  components/
    ui/
      SearchBar.tsx
      Pagination.tsx
      LoadingState.tsx
      ErrorState.tsx
      EmptyState.tsx
    movie/
      MovieCard.tsx
      MovieGrid.tsx
      MovieModal.tsx
      FavoriteButton.tsx
    layout/
      Header.tsx
      Footer.tsx
  hooks/
    useMovies.ts
    useFavorites.ts
    useDebounce.ts
  services/
    tmdb.ts
  types/
    movie.ts
  constants/
    api.ts
  utils/
    storage.ts
    helpers.ts
  lib/
    axios.ts
```

## Environment Variables

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
```

The API key is required for browsing, searching, and fetching movie details.

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deployment

Deploy the app on Vercel:

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_TMDB_API_KEY` in the Vercel environment variables.
4. Deploy the project.

## Future Improvements

- Add genre filters and sorting
- Add a favorites page
- Cache API responses for smoother navigation
- Add richer movie metadata in the detail view
- Add tests for hooks and UI statesThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
