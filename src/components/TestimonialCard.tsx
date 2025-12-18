import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  location: string;
  rating: number;
  comment: string;
  imageUrl: string;
  activity: string;
}

export function TestimonialCard({ 
  name, 
  location, 
  rating, 
  comment, 
  imageUrl,
  activity 
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 relative">
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 text-[#f5f0eb]">
        <Quote className="w-12 h-12" fill="currentColor" />
      </div>

      {/* Profile */}
      <div className="flex items-center gap-4 mb-4 relative z-10">
        <img 
          src={imageUrl} 
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-4 border-[#f5f0eb]"
        />
        <div>
          <h5 className="text-gray-900">{name}</h5>
          <p className="text-gray-500 text-sm">{location}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, index) => (
          <Star 
            key={index}
            className={`w-4 h-4 ${
              index < rating 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Activity Tag */}
      <span className="inline-block px-3 py-1 bg-[#f5f0eb] text-[#7d5a3e] rounded-full text-xs font-medium mb-3">
        {activity}
      </span>

      {/* Comment */}
      <p className="text-gray-700 leading-relaxed text-sm">
        "{comment}"
      </p>
    </div>
  );
}
