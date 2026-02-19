import { useState, useEffect } from 'react';
import MovieCard, { MovieCardSkeleton } from '@/components/MovieCard';
import MovieModal from '@/components/MovieModal';
import { OmdbMovie, searchByType } from '@/services/api';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ContentPageProps {
  title: string;
  query: string;
  type: string;
  emoji: string;
}

const ContentPage = ({ title, query, type, emoji }: ContentPageProps) => {
  const [movies, setMovies] = useState<OmdbMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState<OmdbMovie | null>(null);

  const totalPages = Math.ceil(totalResults / 10);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const data = await searchByType(query, type, page);
        if (data.Search) {
          setMovies(data.Search);
          setTotalResults(parseInt(data.totalResults) || 0);
        } else {
          setMovies([]);
        }
      } catch {
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };
    fetch();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query, type, page]);

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-foreground mb-8">
          {emoji} {title}
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => <MovieCardSkeleton key={i} compact />)
            : movies.map(movie => (
                <div key={movie.imdbID} onClick={() => setSelectedMovie(movie)}>
                  <MovieCard movie={movie} compact />
                </div>
              ))}
        </div>

        {!loading && movies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🎬</p>
            <p className="text-muted-foreground text-lg">No results found</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-1 bg-secondary hover:bg-muted disabled:opacity-40 text-foreground px-4 py-2 rounded-lg transition-colors text-sm font-medium"
            >
              <ChevronLeft size={16} /> Prev
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let p = page - 2 + i;
                if (p < 1) p = i + 1;
                if (p > totalPages) p = totalPages - (4 - i);
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${
                      p === page
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex items-center gap-1 bg-secondary hover:bg-muted disabled:opacity-40 text-foreground px-4 py-2 rounded-lg transition-colors text-sm font-medium"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
};

export const MoviesPage = () => (
  <ContentPage title="Movies" query="movie" type="movie" emoji="🎬" />
);

export const TVShowsPage = () => (
  <ContentPage title="TV Shows" query="series" type="series" emoji="📺" />
);

export const AnimePage = () => (
  <ContentPage title="Anime" query="anime" type="" emoji="🎌" />
);

export default ContentPage;
