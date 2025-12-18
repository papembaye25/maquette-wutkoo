import { MapPin } from 'lucide-react';

interface DestinationCardProps {
  name: string;
  country: string;
  activitiesCount: number;
  imageUrl: string;
}

export function DestinationCard({ name, country, activitiesCount, imageUrl }: DestinationCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300">
        {/* Image */}
        <div className="relative h-80 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4" />
            <span className="text-sm text-white/90">{country}</span>
          </div>
          <h3 className="text-white mb-2">{name}</h3>
          <p className="text-white/80 text-sm">
            {activitiesCount} activités disponibles
          </p>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-[#7d5a3e]/0 group-hover:bg-[#7d5a3e]/10 transition-colors duration-300"></div>
      </div>
    </div>
  );
}
