import { Star, Award, MessageCircle, MapPin } from 'lucide-react';

interface GuideCardProps {
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviewCount: number;
  certified: boolean;
  languages: string[];
  imageUrl: string;
}

export function GuideCard({ 
  name, 
  specialty, 
  location, 
  rating, 
  reviewCount, 
  certified,
  languages,
  imageUrl 
}: GuideCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer group">
      {/* Image with Badge */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {certified && (
          <div className="absolute top-4 right-4 bg-[#7d5a3e] text-white px-3 py-2 rounded-full shadow-lg flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span className="text-xs font-semibold">Certifié</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Name & Rating */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <h4 className="text-gray-900 mb-1">{name}</h4>
            <p className="text-[#7d5a3e] text-sm font-medium">{specialty}</p>
          </div>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-sm">{rating}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>

        {/* Languages */}
        <div className="flex flex-wrap gap-2 mb-4">
          {languages.map((lang, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-[#f5f0eb] text-[#7d5a3e] rounded-full text-xs font-medium"
            >
              {lang}
            </span>
          ))}
        </div>

        {/* Reviews */}
        <div className="flex items-center gap-1 text-gray-600 text-sm mb-4">
          <MessageCircle className="w-4 h-4" />
          <span>{reviewCount} avis</span>
        </div>

        {/* CTA */}
        <button className="w-full py-3 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium">
          Voir le profil
        </button>
      </div>
    </div>
  );
}
