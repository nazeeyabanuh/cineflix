import { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { OmdbMovieDetail, getMovieById } from '@/services/api';
import MovieModal from './MovieModal';
import { OmdbMovie } from '@/services/api';

interface HeroBannerProps {
  movie?: OmdbMovie;
}

const FEATURED_ID = 'tt1375666'; // Inception

const HeroBanner = ({ movie }: HeroBannerProps) => {
  const [detail, setDetail] = useState<OmdbMovieDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const id = movie?.imdbID || FEATURED_ID;
    getMovieById(id).then(setDetail).catch(() => {});
  }, [movie]);

  const backdropMovie = movie || detail;

  if (!detail) {
    return (
      <div className="relative w-full h-[60vh] md:h-[80vh] bg-muted animate-pulse flex items-end pb-16 px-8 md:px-16">
        <div className="space-y-3 max-w-xl">
          <div className="h-10 bg-muted-foreground/20 rounded w-64" />
          <div className="h-4 bg-muted-foreground/20 rounded w-full" />
          <div className="h-4 bg-muted-foreground/20 rounded w-3/4" />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
        {/* Background poster */}
        {detail.Poster && detail.Poster !== 'N/A' && (
          <img
            src={detail.Poster}
            alt={detail.Title}
            className="absolute inset-0 w-full h-full object-cover object-top scale-110"
            onLoad={() => setImgLoaded(true)}
          />
        )}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        {/* Content */}
        <div className="relative h-full flex items-end pb-16 md:pb-24 px-6 md:px-16 max-w-2xl">
          <div className="animate-fade-in space-y-4">
            <h1 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
              {detail.Title}
            </h1>

            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              {detail.imdbRating !== 'N/A' && (
                <span className="text-yellow-400 font-semibold">⭐ {detail.imdbRating}</span>
              )}
              <span>{detail.Year}</span>
              {detail.Runtime !== 'N/A' && <span>{detail.Runtime}</span>}
              {detail.Rated !== 'N/A' && (
                <span className="border border-border px-1.5 py-0.5 text-xs rounded">{detail.Rated}</span>
              )}
            </div>

            {detail.Plot && detail.Plot !== 'N/A' && (
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed line-clamp-3">
                {detail.Plot}
              </p>
            )}

            {detail.Genre && detail.Genre !== 'N/A' && (
              <p className="text-xs text-muted-foreground">
                {detail.Genre.split(',').map(g => (
                  <span key={g} className="inline-block border border-border rounded px-2 py-0.5 mr-1.5 mb-1">
                    {g.trim()}
                  </span>
                ))}
              </p>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setModalOpen(true)}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2.5 rounded transition-colors"
              >
                <Play size={18} fill="currentColor" /> Play
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground font-semibold px-6 py-2.5 rounded transition-colors"
              >
                <Info size={18} /> More Info
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && detail && (
        <MovieModal
          movie={{ imdbID: detail.imdbID, Title: detail.Title, Year: detail.Year, Type: detail.Type, Poster: detail.Poster }}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
};

export default HeroBanner;
