import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard, { MovieCardSkeleton } from './MovieCard';
import { OmdbMovie, searchMovies, searchByType } from '@/services/api';

interface SliderRowProps {
  title: string;
  query: string;
  type?: string;
  emoji?: string;
}

const SliderRow = ({ title, query, type, emoji }: SliderRowProps) => {
  const [movies, setMovies] = useState<OmdbMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const data = type
          ? await searchByType(query, type)
          : await searchMovies(query);
        if (data.Search) setMovies(data.Search);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [query, type]);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 400;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <div className="py-6">
      <h2 className="text-foreground text-xl font-bold mb-4 px-6 md:px-12">
        {emoji} {title}
      </h2>

      <div className="relative group">
        {/* Left arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-background/70 hover:bg-background/90 text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Scroll container */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto hide-scrollbar px-6 md:px-12 pb-2"
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <MovieCardSkeleton key={i} />)
            : movies.map(movie => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-background/70 hover:bg-background/90 text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};

export default SliderRow;
