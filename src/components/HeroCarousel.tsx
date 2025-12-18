import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search, MapPin, Calendar, Compass } from 'lucide-react';

interface Slide {
  imageUrl: string;
  title: string;
  subtitle: string;
}

interface HeroCarouselProps {
  onSearch?: (destination: string, activity: string, date: string) => void;
}

export function HeroCarousel({ onSearch }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [destination, setDestination] = useState('');
  const [activity, setActivity] = useState('');
  const [date, setDate] = useState('');

  const slides: Slide[] = [
    {
      imageUrl: "https://images.unsplash.com/photo-1714829732360-ab1e863f4bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhY2glMjBib2F0JTIwdG91cmlzbXxlbnwxfHx8fDE3NjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Découvrez l'Afrique Authentique",
      subtitle: "Réservez des expériences uniques avec des guides locaux certifiés"
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1683716641906-8a36948dd31f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYm9hdCUyMHN1bnNldCUyMG9jZWFufGVufDF8fHx8MTc2NTcwNzI5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Voyages Inoubliables",
      subtitle: "Explorez les côtes africaines avec nos propriétaires de bateaux passionnés"
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1663167529628-4050fc9a15f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwZGVzZXJ0JTIwdHJhdmVsfGVufDF8fHx8MTc2NTcwMzMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Aventures Extraordinaires",
      subtitle: "Des déserts aux océans, vivez l'Afrique dans toute sa splendeur"
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1577455486223-089171b4572f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY1NzA3MjkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Paradis Tropicaux",
      subtitle: "Détendez-vous sur les plus belles plages d'Afrique de l'Est"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(destination, activity, date);
    }
  };

  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Carousel Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={slide.imageUrl} 
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60"></div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          {/* Heading */}
          <h1 className="text-white mb-4 animate-fade-in">
            {slides[currentSlide].title}
          </h1>
          <p className="text-white/90 text-xl mb-12 max-w-2xl mx-auto">
            {slides[currentSlide].subtitle}
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Destination */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <MapPin className="w-5 h-5 text-[#7d5a3e] flex-shrink-0" />
                <div className="flex-1 text-left">
                  <label className="block text-xs text-gray-500 mb-1">Destination</label>
                  <input 
                    type="text" 
                    placeholder="Où allez-vous ?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-transparent border-none outline-none font-medium text-gray-800"
                  />
                </div>
              </div>

              {/* Activity */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <Compass className="w-5 h-5 text-[#7d5a3e] flex-shrink-0" />
                <div className="flex-1 text-left">
                  <label className="block text-xs text-gray-500 mb-1">Activité</label>
                  <input 
                    type="text" 
                    placeholder="Que faire ?"
                    value={activity}
                    onChange={(e) => setActivity(e.target.value)}
                    className="w-full bg-transparent border-none outline-none font-medium text-gray-800"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <Calendar className="w-5 h-5 text-[#7d5a3e] flex-shrink-0" />
                <div className="flex-1 text-left">
                  <label className="block text-xs text-gray-500 mb-1">Date</label>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent border-none outline-none font-medium text-gray-800"
                  />
                </div>
              </div>

              {/* Search Button */}
              <button 
                type="submit"
                className="bg-[#7d5a3e] text-white rounded-xl hover:bg-[#5c4330] transition-all flex items-center justify-center gap-2 p-4 font-medium shadow-lg hover:shadow-xl"
              >
                <Search className="w-5 h-5" />
                Rechercher
              </button>
            </div>
          </form>

          {/* Quick Links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <span className="text-white/80 text-sm">Recherches populaires :</span>
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-sm backdrop-blur-sm transition-colors">
              Parc de Niokolokoba
            </button>
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-sm backdrop-blur-sm transition-colors">
              Tour en pirogue
            </button>
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-sm backdrop-blur-sm transition-colors">
              Plongée Cap-Vert
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
