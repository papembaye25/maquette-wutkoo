import { Star, Clock, Users, MapPin } from 'lucide-react';

interface ActivityCardProps {
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  duration: string;
  groupSize: string;
  imageUrl: string;
}

export function ActivityCard({ 
  title, 
  location, 
  price, 
  rating, 
  reviewCount, 
  duration, 
  groupSize,
  imageUrl 
}: ActivityCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-sm">{rating}</span>
            <span className="text-gray-500 text-xs">({reviewCount})</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Location */}
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>

        {/* Title */}
        <h4 className="text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">{title}</h4>

        {/* Info */}
        <div className="flex items-center gap-4 text-gray-600 text-sm mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{groupSize}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-gray-500 text-xs">À partir de</p>
            <p className="text-[#7d5a3e]" style={{ fontSize: '1.5rem', fontWeight: '700' }}>
              {price.toLocaleString()} FCFA
            </p>
          </div>
          <button className="px-6 py-2 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium">
            Réserver
          </button>
        </div>
      </div>
    </div>
  );
}