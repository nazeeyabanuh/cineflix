import { useState } from 'react';
import { OmdbMovie, OmdbMovieDetail, getMovieById } from '@/services/api';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import MovieModal from './MovieModal';

interface MovieCardProps {
  movie: OmdbMovie;
  compact?: boolean;
}

const MovieCard = ({ movie, compact = false }: MovieCardProps) => {
  const [hovered, setHovered] = useState(false);
  const [detail, setDetail] = useState<OmdbMovieDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleMouseEnter = async () => {
    setHovered(true);
    if (!detail) {
      try {
        const data = await getMovieById(movie.imdbID);
        setDetail(data);
      } catch {
        // ignore
      }
    }
  };

  const typeColor = movie.Type === 'movie' ? 'bg-primary/90' : movie.Type === 'series' ? 'bg-blue-600/90' : 'bg-purple-600/90';

  return (
    <>
      <div
        className={`relative rounded overflow-hidden cursor-pointer group card-hover bg-card shrink-0 ${
          compact ? 'w-36 md:w-44' : 'w-40 md:w-48'
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setModalOpen(true)}
      >
        {/* Poster */}
        <div className={`${compact ? 'h-52 md:h-64' : 'h-56 md:h-72'} w-full relative overflow-hidden`}>
          {imgError || movie.Poster === 'N/A' ? (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="text-muted-foreground text-xs text-center px-2">{movie.Title}</span>
            </div>
          ) : (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          )}

          {/* Type badge */}
          <span className={`absolute top-2 left-2 text-[10px] font-semibold text-white px-1.5 py-0.5 rounded ${typeColor} capitalize`}>
            {movie.Type}
          </span>

          {/* Hover overlay */}
          {hovered && (
            <div className="absolute inset-0 bg-background/80 flex flex-col justify-end p-3 animate-fade-in">
              <p className="text-foreground text-xs font-semibold line-clamp-2">{movie.Title}</p>
              <p className="text-muted-foreground text-[11px] mt-1">{movie.Year}</p>
              {detail && detail.Plot && detail.Plot !== 'N/A' && (
                <p className="text-muted-foreground text-[10px] mt-1.5 line-clamp-3">{detail.Plot}</p>
              )}
              {detail && detail.imdbRating && detail.imdbRating !== 'N/A' && (
                <p className="text-yellow-400 text-[11px] mt-1">⭐ {detail.imdbRating}/10</p>
              )}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-2">
          <p className="text-foreground text-xs font-medium line-clamp-1">{movie.Title}</p>
          <p className="text-muted-foreground text-[11px]">{movie.Year}</p>
        </div>
      </div>

      {modalOpen && (
        <MovieModal
          movie={movie}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
};

export const MovieCardSkeleton = ({ compact = false }: { compact?: boolean }) => (
  <div className={`shrink-0 rounded overflow-hidden ${compact ? 'w-36 md:w-44' : 'w-40 md:w-48'}`}>
    <Skeleton className={`${compact ? 'h-52 md:h-64' : 'h-56 md:h-72'} w-full`} />
    <div className="p-2 space-y-1">
      <Skeleton className="h-3 w-3/4" />
      <Skeleton className="h-2.5 w-1/3" />
    </div>
  </div>
);

export default MovieCard;
