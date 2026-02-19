import HeroBanner from '@/components/HeroBanner';
import SliderRow from '@/components/SliderRow';

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroBanner />

      <div className="pb-16 -mt-8 relative z-10">
        <SliderRow title="Popular Movies" query="avengers" emoji="🔥" />
        <SliderRow title="Top Rated" query="marvel" emoji="⭐" />
        <SliderRow title="Trending TV Shows" query="series" type="series" emoji="📺" />
        <SliderRow title="Anime" query="anime" emoji="🎌" />
        <SliderRow title="Action Movies" query="action" type="movie" emoji="🎬" />
      </div>
    </div>
  );
};

export default Home;
