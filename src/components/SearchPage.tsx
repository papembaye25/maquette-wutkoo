import { useState } from 'react';
import { ActivityCard } from './ActivityCard';
import { Filter, SlidersHorizontal, X } from 'lucide-react';

interface SearchPageProps {
  initialDestination?: string;
  initialActivity?: string;
  initialDate?: string;
}

export function SearchPage({ initialDestination = '', initialActivity = '', initialDate = '' }: SearchPageProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('popular');

  // Mock activities data
  const allActivities = [
    {
      title: "Plongée sous-marine à Zanzibar",
      location: "Zanzibar, Tanzanie",
      price: 55000,
      rating: 4.9,
      reviewCount: 234,
      duration: "4h",
      groupSize: "Max 8",
      imageUrl: "https://images.unsplash.com/photo-1758968507502-1ddea715ec49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm9ya2VsaW5nJTIwZGl2aW5nJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzY1NzA1ODMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Nautique"
    },
    {
      title: "Safari wildlife au coucher du soleil",
      location: "Serengeti, Tanzanie",
      price: 78000,
      rating: 5.0,
      reviewCount: 189,
      duration: "6h",
      groupSize: "Max 6",
      imageUrl: "https://images.unsplash.com/photo-1763878119119-aff0820121fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMHRvdXJ8ZW58MXx8fHwxNzY1NzA1ODMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Safari"
    },
    {
      title: "Tour en bateau traditionnel au coucher du soleil",
      location: "Lac Rose, Sénégal",
      price: 29000,
      rating: 4.8,
      reviewCount: 156,
      duration: "3h",
      groupSize: "Max 12",
      imageUrl: "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Nautique"
    },
    {
      title: "Découverte culturelle et artisanat local",
      location: "Marrakech, Maroc",
      price: 42000,
      rating: 4.7,
      reviewCount: 203,
      duration: "5h",
      groupSize: "Max 10",
      imageUrl: "https://images.unsplash.com/photo-1669005544311-1787b7fb935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjB0b3VyfGVufDF8fHx8MTc2NTcwNTgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Culture"
    },
    {
      title: "Randonnée et trekking dans l'Atlas",
      location: "Marrakech, Maroc",
      price: 65000,
      rating: 4.8,
      reviewCount: 167,
      duration: "8h",
      groupSize: "Max 8",
      imageUrl: "https://images.unsplash.com/photo-1663167529628-4050fc9a15f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwZGVzZXJ0JTIwdHJhdmVsfGVufDF8fHx8MTc2NTcwMzMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Aventure"
    },
    {
      title: "Excursion en quad dans le désert",
      location: "Sahara, Maroc",
      price: 85000,
      rating: 4.9,
      reviewCount: 221,
      duration: "4h",
      groupSize: "Max 6",
      imageUrl: "https://images.unsplash.com/photo-1683716641906-8a36948dd31f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYm9hdCUyMHN1bnNldCUyMG9jZWFufGVufDF8fHx8MTc2NTcwNzI5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Aventure"
    }
  ];

  const categories = ["Nautique", "Safari", "Culture", "Aventure", "Plongée", "Gastronomie"];

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-gray-900 mb-2">Résultats de recherche</h2>
              <p className="text-gray-600">
                {allActivities.length} activités trouvées
                {initialDestination && ` à ${initialDestination}`}
              </p>
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filtres
            </button>
          </div>

          {/* Active Filters */}
          {selectedCategories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedCategories.map(category => (
                <span 
                  key={category}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-[#7d5a3e] text-white rounded-full text-sm"
                >
                  {category}
                  <button onClick={() => toggleCategory(category)}>
                    <X className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`w-80 bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-24 ${
            showFilters ? 'block' : 'hidden lg:block'
          }`}>
            <h4 className="text-gray-900 mb-6">Filtrer par</h4>

            {/* Categories */}
            <div className="mb-6">
              <h5 className="text-gray-900 mb-3">Catégories</h5>
              <div className="space-y-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleCategory(category)}
                      className="w-4 h-4 text-[#7d5a3e] rounded border-gray-300 focus:ring-[#7d5a3e]"
                    />
                    <span className="text-gray-700 text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h5 className="text-gray-900 mb-3">Prix (FCFA)</h5>
              <div className="space-y-2">
                <input 
                  type="range" 
                  min="0" 
                  max="200000" 
                  step="5000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>0 FCFA</span>
                  <span>{priceRange[1].toLocaleString()} FCFA</span>
                </div>
              </div>
            </div>

            {/* Duration */}
            <div className="mb-6">
              <h5 className="text-gray-900 mb-3">Durée</h5>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-[#7d5a3e] rounded border-gray-300" />
                  <span className="text-gray-700 text-sm">Moins de 3h</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-[#7d5a3e] rounded border-gray-300" />
                  <span className="text-gray-700 text-sm">3h - 6h</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-[#7d5a3e] rounded border-gray-300" />
                  <span className="text-gray-700 text-sm">Plus de 6h</span>
                </label>
              </div>
            </div>

            {/* Rating */}
            <div className="mb-6">
              <h5 className="text-gray-900 mb-3">Note minimum</h5>
              <div className="space-y-2">
                {[5, 4.5, 4, 3.5].map(rating => (
                  <label key={rating} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="rating" className="w-4 h-4 text-[#7d5a3e]" />
                    <span className="text-gray-700 text-sm">{rating}+ ⭐</span>
                  </label>
                ))}
              </div>
            </div>

            <button className="w-full py-3 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium">
              Appliquer les filtres
            </button>
          </aside>

          {/* Results Grid */}
          <main className="flex-1">
            {/* Sort Options */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="text-gray-600 text-sm">Trier par:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#7d5a3e]"
                >
                  <option value="popular">Les plus populaires</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="rating">Meilleures notes</option>
                </select>
              </div>
            </div>

            {/* Activities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allActivities.map((activity, index) => (
                <ActivityCard 
                  key={index}
                  {...activity}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
