import { useState } from 'react';
import { Star, Clock, Users, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Activity {
  id: number;
  title: string;
  category: string;
  location: string;
  description: string;
  imageUrl: string;
  price: number;
  rating: number;
  reviewCount: number;
  duration: string;
  groupSize: string;
}

export function ActivitiesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Toutes les activités', icon: '🌍' },
    { id: 'safari', name: 'Safari', icon: '🦁' },
    { id: 'nautique', name: 'Nautique', icon: '🚤' },
    { id: 'culture', name: 'Culture', icon: '🎭' },
    { id: 'randonnee', name: 'Randonnée', icon: '🥾' },
    { id: 'plongee', name: 'Plongée', icon: '🤿' },
    { id: 'gastronomie', name: 'Gastronomie', icon: '🍽️' }
  ];

  const activities: Activity[] = [
    {
      id: 1,
      title: "Safari photographique au lever du soleil",
      category: "safari",
      location: "Serengeti, Tanzanie",
      description: "Observez les animaux sauvages dans leur habitat naturel pendant les heures dorées du matin.",
      imageUrl: "https://images.unsplash.com/photo-1763878119119-aff0820121fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMHRvdXJ8ZW58MXx8fHwxNjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 95000,
      rating: 5.0,
      reviewCount: 234,
      duration: "5h",
      groupSize: "Max 6"
    },
    {
      id: 2,
      title: "Plongée sous-marine avec les tortues",
      category: "plongee",
      location: "Zanzibar, Tanzanie",
      description: "Explorez les récifs coralliens et nagez aux côtés des tortues marines géantes.",
      imageUrl: "https://images.unsplash.com/photo-1758968507502-1ddea715ec49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm9ya2VsaW5nJTIwZGl2aW5nJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzY1NzA1ODMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 55000,
      rating: 4.9,
      reviewCount: 189,
      duration: "4h",
      groupSize: "Max 8"
    },
    {
      id: 3,
      title: "Tour en pirogue traditionnelle",
      category: "nautique",
      location: "Lac Rose, Sénégal",
      description: "Naviguez sur les eaux roses du lac Retba avec un guide local expérimenté.",
      imageUrl: "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 29000,
      rating: 4.8,
      reviewCount: 156,
      duration: "3h",
      groupSize: "Max 12"
    },
    {
      id: 4,
      title: "Visite culturelle et artisanat berbère",
      category: "culture",
      location: "Marrakech, Maroc",
      description: "Découvrez les traditions artisanales et rencontrez les artisans locaux dans les souks.",
      imageUrl: "https://images.unsplash.com/photo-1669005544311-1787b7fb935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjB0b3VyfGVufDF8fHx8MTc2NTcwNTgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      price: 42000,
      rating: 4.7,
      reviewCount: 203,
      duration: "5h",
      groupSize: "Max 10"
    },
    {
      id: 5,
      title: "Randonnée dans l'Atlas",
      category: "randonnee",
      location: "Haut Atlas, Maroc",
      description: "Trek à travers les montagnes majestueuses avec panoramas spectaculaires.",
      imageUrl: "https://images.unsplash.com/photo-1663167529628-4050fc9a15f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwZGVzZXJ0JTIwdHJhdmVsfGVufDF8fHx8MTc2NTcwMzMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      price: 68000,
      rating: 4.9,
      reviewCount: 178,
      duration: "8h",
      groupSize: "Max 8"
    },
    {
      id: 6,
      title: "Cours de cuisine traditionnelle",
      category: "gastronomie",
      location: "Dakar, Sénégal",
      description: "Apprenez à préparer des plats sénégalais authentiques avec un chef local.",
      imageUrl: "https://images.unsplash.com/photo-1751708692623-44fe44b6bcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjBkYW5jZXxlbnwxfHx8fDE3NjU4MzYwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 35000,
      rating: 4.8,
      reviewCount: 142,
      duration: "4h",
      groupSize: "Max 6"
    },
    {
      id: 7,
      title: "Safari aquatique en kayak",
      category: "nautique",
      location: "Seychelles",
      description: "Pagayez dans les eaux cristallines et découvrez la faune marine exceptionnelle.",
      imageUrl: "https://images.unsplash.com/photo-1597499224930-8cbdad42ffd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXljaGVsbGVzJTIwdHJvcGljYWwlMjBpc2xhbmR8ZW58MXx8fHwxNzY1ODM2MDA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 75000,
      rating: 4.9,
      reviewCount: 167,
      duration: "3h",
      groupSize: "Max 4"
    },
    {
      id: 8,
      title: "Nuit dans le désert sous les étoiles",
      category: "randonnee",
      location: "Sahara, Maroc",
      description: "Bivouac authentique avec dîner traditionnel et observation des étoiles.",
      imageUrl: "https://images.unsplash.com/photo-1683716641906-8a36948dd31f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYm9hdCUyMHN1bnNldCUyMG9jZWFufGVufDF8fHx8MTc2NTcwNzI5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      price: 82000,
      rating: 5.0,
      reviewCount: 298,
      duration: "24h",
      groupSize: "Max 10"
    }
  ];

  const filteredActivities = selectedCategory === 'all' 
    ? activities 
    : activities.filter(activity => activity.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-[#7d5a3e] to-[#5c4330] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1714829732360-ab1e863f4bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhY2glMjBib2F0JTIwdG91cmlzbXxlbnwxfHx8fDE3NjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Activities"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-white mb-4">Activités & Expériences</h1>
            <p className="text-white/90 text-xl max-w-2xl">
              Vivez des moments inoubliables avec nos activités soigneusement sélectionnées
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white border-b border-gray-200 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-6 overflow-x-auto hide-scrollbar">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-[#7d5a3e] text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-16 bg-[#f5f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-gray-900 mb-2">
              {selectedCategory === 'all' 
                ? 'Toutes nos activités' 
                : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600">{filteredActivities.length} activité{filteredActivities.length > 1 ? 's' : ''} disponible{filteredActivities.length > 1 ? 's' : ''}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={activity.imageUrl}
                    alt={activity.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#7d5a3e] text-white rounded-full text-sm font-semibold">
                    {categories.find(c => c.id === activity.category)?.icon} {categories.find(c => c.id === activity.category)?.name}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-gray-900 mb-2 group-hover:text-[#7d5a3e] transition-colors">
                    {activity.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {activity.description}
                  </p>

                  {/* Location */}
                  <p className="text-gray-500 text-sm mb-4">{activity.location}</p>

                  {/* Info Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                      <Clock className="w-4 h-4" />
                      {activity.duration}
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                      <Users className="w-4 h-4" />
                      {activity.groupSize}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-gray-900">{activity.rating}</span>
                    <span className="text-gray-500 text-sm">({activity.reviewCount} avis)</span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-gray-500 text-xs">À partir de</p>
                      <p className="text-[#7d5a3e]" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        {activity.price.toLocaleString()} FCFA
                      </p>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-1 px-6 py-2 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0"
                    >
                      Réserver
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#7d5a3e] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-4">Vous ne trouvez pas ce que vous cherchez ?</h2>
          <p className="text-white/90 text-lg mb-8">
            Contactez-nous pour créer une expérience sur mesure adaptée à vos envies
          </p>
          <button className="px-8 py-4 bg-white text-[#7d5a3e] rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-xl">
            Créer mon expérience personnalisée
          </button>
        </div>
      </section>
    </div>
  );
}
