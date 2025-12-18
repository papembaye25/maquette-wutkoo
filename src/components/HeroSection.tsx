import {
  Search,
  MapPin,
  Calendar,
  Compass,
} from "lucide-react";

interface HeroSectionProps {
  imageUrl: string;
}

export function HeroSection({ imageUrl }: HeroSectionProps) {
  return (
    <section className="relative h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={imageUrl}
          alt="African tourism experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h1 className="text-white mb-4">
          Découvrez l'Afrique Authentique
        </h1>
        <p className="text-white/90 text-xl mb-12 max-w-2xl mx-auto">
          Réservez des expériences uniques avec des guides
          locaux certifiés et des propriétaires de bateaux
          passionnés
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Destination */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <MapPin className="w-5 h-5 text-[#7d5a3e] flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Où allez-vous ?"
                  className="w-full bg-transparent border-none outline-none font-medium text-gray-800"
                />
              </div>
            </div>

            {/* Activity */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <Compass className="w-5 h-5 text-[#7d5a3e] flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">
                  Activité
                </label>
                <input
                  type="text"
                  placeholder="Que faire ?"
                  className="w-full bg-transparent border-none outline-none font-medium text-gray-800"
                />
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <Calendar className="w-5 h-5 text-[#7d5a3e] flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full bg-transparent border-none outline-none font-medium text-gray-800"
                />
              </div>
            </div>

            {/* Search Button */}
            <button className="bg-[#7d5a3e] text-white rounded-xl hover:bg-[#5c4330] transition-all flex items-center justify-center gap-2 p-4 font-medium shadow-lg hover:shadow-xl">
              <Search className="w-5 h-5" />
              Rechercher
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <span className="text-white/80 text-sm">
            Recherches populaires :
          </span>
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
    </section>
  );
}