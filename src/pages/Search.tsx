import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MovieCard, { MovieCardSkeleton } from '@/components/MovieCard';
import { OmdbMovie, searchMovies } from '@/services/api';
import { Search } from 'lucide-react';

const SearchPage = () => {
  const { query } = useParams<{ query: string }>();
  const navigate = useNavigate();
  const [movies, setMovies] = useState<OmdbMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(query || '');
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setSearchInput(decodeURIComponent(query));
    searchMovies(decodeURIComponent(query))
      .then(data => {
        if (data.Search) {
          setMovies(data.Search);
          setTotalResults(parseInt(data.totalResults) || 0);
        } else {
          setMovies([]);
          setTotalResults(0);
        }
      })
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search/${encodeURIComponent(searchInput.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex gap-3 mb-8 max-w-lg">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Search movies, shows, anime..."
              className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-3 rounded-lg font-semibold text-sm transition-colors"
          >
            Search
          </button>
        </form>

        {/* Results header */}
        {query && !loading && (
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              {movies.length > 0
                ? `Results for "${decodeURIComponent(query)}"`
                : `No results for "${decodeURIComponent(query)}"`}
            </h1>
            {totalResults > 0 && (
              <p className="text-muted-foreground text-sm mt-1">{totalResults} titles found</p>
            )}
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => <MovieCardSkeleton key={i} compact />)
            : movies.map(movie => <MovieCard key={movie.imdbID} movie={movie} compact />)}
        </div>

        {/* Empty state */}
        {!loading && movies.length === 0 && query && (
          <div className="text-center py-24">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-xl font-semibold text-foreground mb-2">No results found</p>
            <p className="text-muted-foreground">Try different keywords or check the spelling</p>
          </div>
        )}

        {/* Initial state */}
        {!query && (
          <div className="text-center py-24">
            <p className="text-6xl mb-4">🎬</p>
            <p className="text-xl font-semibold text-foreground mb-2">Search for content</p>
            <p className="text-muted-foreground">Find your favorite movies, TV shows, and anime</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
