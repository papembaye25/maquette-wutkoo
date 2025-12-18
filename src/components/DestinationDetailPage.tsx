import { useState } from 'react';
import { ArrowLeft, MapPin, Star, Calendar, Users, Heart, Share2, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DestinationDetailProps {
  destination: {
    id: number;
    name: string;
    country: string;
    region: string;
    description: string;
    fullDescription: string;
    imageUrl: string;
    gallery: string[];
    activitiesCount: number;
    rating: number;
    reviewCount: number;
    price: number;
    type: string;
    highlights: string[];
    bestTime: string;
    duration: string;
    difficulty: string;
  };
  onBack: () => void;
}

export function DestinationDetailPage({ destination, onBack }: DestinationDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % destination.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + destination.gallery.length) % destination.gallery.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button */}
      <div className="bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-[#7d5a3e] transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour aux destinations
          </button>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="relative h-[600px] bg-gray-900">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={destination.gallery[currentImageIndex]}
            alt={`${destination.name} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>

        {/* Gallery Navigation */}
        <div className="absolute inset-0 flex items-center justify-between px-6">
          <button
            onClick={prevImage}
            className="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-800 shadow-xl transition-all hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-800 shadow-xl transition-all hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Gallery Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {destination.gallery.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImageIndex
                  ? 'bg-white w-8'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex gap-3">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all ${
              isFavorite
                ? 'bg-red-500 text-white'
                : 'bg-white/90 hover:bg-white text-gray-800'
            }`}
            aria-label="Add to favorites"
          >
            <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
          <button
            className="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-800 shadow-xl transition-all"
            aria-label="Share"
          >
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-1.5 bg-[#7d5a3e] text-white rounded-full text-sm font-semibold">
                    {destination.type}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-gray-900">{destination.rating}</span>
                    <span className="text-gray-500">({destination.reviewCount} avis)</span>
                  </div>
                </div>

                <h1 className="text-gray-900 mb-3">{destination.name}</h1>
                <div className="flex items-center gap-2 text-gray-600 text-lg">
                  <MapPin className="w-5 h-5" />
                  {destination.country} • {destination.region}
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-gray-900 mb-4">À propos de cette destination</h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-4">
                  {destination.fullDescription}
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {destination.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="mb-8">
                <h3 className="text-gray-900 mb-6">Points forts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-[#f5f0eb] rounded-xl"
                    >
                      <div className="w-6 h-6 bg-[#7d5a3e] text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4" />
                      </div>
                      <p className="text-gray-700">{highlight}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick Info */}
              <div className="mb-8">
                <h3 className="text-gray-900 mb-6">Informations pratiques</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-white border border-gray-200 rounded-xl">
                    <Calendar className="w-8 h-8 text-[#7d5a3e] mb-3" />
                    <p className="text-sm text-gray-500 mb-1">Meilleure période</p>
                    <p className="font-semibold text-gray-900">{destination.bestTime}</p>
                  </div>
                  <div className="p-6 bg-white border border-gray-200 rounded-xl">
                    <Users className="w-8 h-8 text-[#7d5a3e] mb-3" />
                    <p className="text-sm text-gray-500 mb-1">Durée recommandée</p>
                    <p className="font-semibold text-gray-900">{destination.duration}</p>
                  </div>
                  <div className="p-6 bg-white border border-gray-200 rounded-xl">
                    <MapPin className="w-8 h-8 text-[#7d5a3e] mb-3" />
                    <p className="text-sm text-gray-500 mb-1">Difficulté</p>
                    <p className="font-semibold text-gray-900">{destination.difficulty}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg">
                  <div className="mb-6">
                    <p className="text-gray-500 text-sm mb-2">À partir de</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#7d5a3e]" style={{ fontSize: '2.5rem', fontWeight: '700' }}>
                        {destination.price.toLocaleString()}
                      </span>
                      <span className="text-gray-600 text-lg">FCFA</span>
                    </div>
                    <p className="text-gray-500 text-sm mt-1">par personne</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">Activités disponibles</span>
                      <span className="font-semibold text-gray-900">{destination.activitiesCount}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">Note moyenne</span>
                      <span className="font-semibold text-gray-900">{destination.rating} / 5</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-gray-600">Avis voyageurs</span>
                      <span className="font-semibold text-gray-900">{destination.reviewCount}</span>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-[#7d5a3e] text-white rounded-xl hover:bg-[#5c4330] transition-all font-semibold shadow-lg hover:shadow-xl mb-3">
                    Explorer les activités
                  </button>
                  <button className="w-full py-4 bg-white text-[#7d5a3e] border-2 border-[#7d5a3e] rounded-xl hover:bg-[#f5f0eb] transition-all font-semibold">
                    Réserver maintenant
                  </button>

                  <p className="text-gray-500 text-sm text-center mt-6">
                    Annulation gratuite jusqu'à 24h avant le départ
                  </p>
                </div>

                {/* Contact Card */}
                <div className="mt-6 bg-[#f5f0eb] rounded-2xl p-6">
                  <h4 className="text-gray-900 mb-3">Besoin d'aide ?</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Notre équipe est là pour vous accompagner
                  </p>
                  <button className="w-full py-3 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium">
                    Nous contacter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Activities Section */}
      <section className="py-16 bg-[#f5f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-8">Activités populaires à {destination.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="h-48 bg-gray-200"></div>
                <div className="p-6">
                  <h4 className="text-gray-900 mb-2 group-hover:text-[#7d5a3e] transition-colors">
                    Activité exemple {index}
                  </h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Découvrez cette activité exceptionnelle
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#7d5a3e] font-semibold">
                      {(Math.random() * 50000 + 30000).toFixed(0)} FCFA
                    </span>
                    <button className="px-4 py-2 bg-[#7d5a3e] text-white rounded-lg text-sm hover:bg-[#5c4330] transition-colors">
                      Voir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
