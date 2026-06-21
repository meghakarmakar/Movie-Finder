import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/movie/FavoriteButton";
import { getMovieDetails } from "@/services/tmdb";
import { formatRating, formatReleaseDate, getPosterUrl } from "@/utils/helpers";

interface MovieDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function MovieDetailsPage({ params }: MovieDetailsPageProps) {
  const resolvedParams = await params;
  const movieId = Number(resolvedParams.id);

  if (Number.isNaN(movieId)) {
    notFound();
  }

  try {
    const movie = await getMovieDetails(movieId);
    const posterUrl = getPosterUrl(movie.poster_path);

    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-blue-400/40 hover:bg-blue-500/15"
          >
            Back to browsing
          </Link>
        </div>
        <article className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-[0_30px_120px_rgba(15,23,42,0.5)] md:grid-cols-[360px_minmax(0,1fr)]">
          <div className="relative min-h-[420px] bg-slate-800">
            {posterUrl ? (
              <Image
                src={posterUrl}
                alt={movie.title}
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover"
                priority
              />
            ) : null}
          </div>
          <div className="space-y-6 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1.5 text-sm font-semibold text-yellow-300">
                ★ {formatRating(movie.vote_average)}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300">
                Release Date {formatReleaseDate(movie.release_date)}
              </span>
            </div>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">{movie.title}</h1>
            <p className="max-w-3xl text-base leading-8 text-slate-300">{movie.overview}</p>
            <div className="flex flex-wrap gap-3">
              <FavoriteButton movie={movie} isFavorite={false} onToggle={() => undefined} />
            </div>
          </div>
        </article>
      </div>
    );
  } catch {
    notFound();
  }
}