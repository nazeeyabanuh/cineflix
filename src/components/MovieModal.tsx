import { useState, useEffect } from 'react';
import { X, Star, Clock, Calendar, Globe, Award } from 'lucide-react';
import { OmdbMovie, OmdbMovieDetail, getMovieById } from '@/services/api';
import { Skeleton } from '@/components/ui/skeleton';

interface MovieModalProps {
  movie: OmdbMovie;
  onClose: () => void;
}

const MovieModal = ({ movie, onClose }: MovieModalProps) => {
  const [detail, setDetail] = useState<OmdbMovieDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovieById(movie.imdbID)
      .then(setDetail)
      .catch(() => {})
      .finally(() => setLoading(false));

    // Lock scroll
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [movie.imdbID]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-card border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header with poster */}
        <div className="relative">
          {loading ? (
            <Skeleton className="w-full h-64" />
          ) : detail?.Poster && detail.Poster !== 'N/A' ? (
            <div className="relative h-64 overflow-hidden rounded-t-lg">
              <img
                src={detail.Poster}
                alt={detail.Title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute bottom-4 left-6 right-12">
                <h2 className="text-2xl font-black text-foreground">{detail.Title}</h2>
              </div>
            </div>
          ) : null}

          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-background/80 hover:bg-secondary text-foreground rounded-full p-1.5 transition-colors z-10"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : detail ? (
            <>
              {/* Meta row */}
              <div className="flex flex-wrap gap-3 text-sm">
                {detail.imdbRating !== 'N/A' && (
                  <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                    <Star size={14} fill="currentColor" /> {detail.imdbRating}/10
                  </span>
                )}
                {detail.Year !== 'N/A' && (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Calendar size={14} /> {detail.Year}
                  </span>
                )}
                {detail.Runtime !== 'N/A' && (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock size={14} /> {detail.Runtime}
                  </span>
                )}
                {detail.Language !== 'N/A' && (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Globe size={14} /> {detail.Language}
                  </span>
                )}
                {detail.Rated !== 'N/A' && (
                  <span className="border border-border text-muted-foreground text-xs px-2 py-0.5 rounded">
                    {detail.Rated}
                  </span>
                )}
              </div>

              {/* Genre */}
              {detail.Genre !== 'N/A' && (
                <div className="flex flex-wrap gap-1.5">
                  {detail.Genre.split(',').map(g => (
                    <span
                      key={g}
                      className="bg-primary/20 text-primary text-xs px-2.5 py-1 rounded-full border border-primary/30"
                    >
                      {g.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Plot */}
              {detail.Plot !== 'N/A' && (
                <p className="text-muted-foreground text-sm leading-relaxed">{detail.Plot}</p>
              )}

              {/* Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm border-t border-border pt-4">
                {detail.Director !== 'N/A' && (
                  <div>
                    <span className="text-muted-foreground">Director: </span>
                    <span className="text-foreground">{detail.Director}</span>
                  </div>
                )}
                {detail.Writer !== 'N/A' && (
                  <div>
                    <span className="text-muted-foreground">Writer: </span>
                    <span className="text-foreground">{detail.Writer}</span>
                  </div>
                )}
                {detail.Actors !== 'N/A' && (
                  <div className="md:col-span-2">
                    <span className="text-muted-foreground">Cast: </span>
                    <span className="text-foreground">{detail.Actors}</span>
                  </div>
                )}
                {detail.Awards !== 'N/A' && (
                  <div className="md:col-span-2 flex items-start gap-1.5">
                    <Award size={14} className="text-yellow-400 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground text-xs">{detail.Awards}</span>
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
