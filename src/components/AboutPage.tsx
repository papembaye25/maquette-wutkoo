import { Target, Eye, Heart, ShieldCheck, Users, Headphones, Award } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutPage() {
  const teamMembers = [
    {
      name: "Amadou Diallo",
      role: "CEO & Fondateur",
      imageUrl: "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbG9jYWwlMjBndWlkZXxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Passionné par le tourisme durable et l'entrepreneuriat social"
    },
    {
      name: "Fatima Hassan",
      role: "Directrice Opérations",
      imageUrl: "https://images.unsplash.com/photo-1664312572933-0563f14484a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3QlMjB0cmF2ZWxlcnxlbnwxfHx8fDE3NjU3MDU4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Experte en gestion de réseau de guides touristiques"
    },
    {
      name: "Kofi Mensah",
      role: "Responsable Technologie",
      imageUrl: "https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmd8ZW58MXx8fHwxNzY1NzYyMjUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Architecte de plateforme et innovation digitale"
    },
    {
      name: "Aïcha Traoré",
      role: "Cheffe du Service Client",
      imageUrl: "https://images.unsplash.com/photo-1553775282-20af80779df7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwY3VzdG9tZXIlMjBzZXJ2aWNlfGVufDF8fHx8MTc2NTgzNjAwNXww&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Spécialiste de l'expérience voyageur et satisfaction client"
    }
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Authenticité",
      description: "Nous valorisons les expériences locales authentiques et les rencontres humaines véritables."
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Confiance",
      description: "Notre processus de certification garantit des guides qualifiés et des expériences sécurisées."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Communauté",
      description: "Nous créons des liens durables entre voyageurs, guides et communautés locales."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description: "Nous nous engageons à offrir des services de qualité supérieure à chaque étape."
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="w-12 h-12" />,
      title: "Guides Locaux Certifiés",
      description: "Tous nos guides sont vérifiés, formés et passionnés par leur région. Ils partagent avec vous leur connaissance intime du territoire."
    },
    {
      icon: <ShieldCheck className="w-12 h-12" />,
      title: "Paiement 100% Sécurisé",
      description: "Système de paiement crypté et protégé. Vos données bancaires sont en sécurité et vos réservations garanties."
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Expériences Authentiques",
      description: "Vivez l'Afrique autrement, loin des circuits touristiques classiques. Découvrez des lieux et traditions uniques."
    },
    {
      icon: <Headphones className="w-12 h-12" />,
      title: "Support Client 24/7",
      description: "Notre équipe est disponible à tout moment pour vous accompagner avant, pendant et après votre voyage."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1751708692623-44fe44b6bcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjBkYW5jZXxlbnwxfHx8fDE3NjU4MzYwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="About WUTKOO"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <h1 className="text-white mb-6">À propos de WUTKOO</h1>
              <p className="text-white/90 text-xl leading-relaxed">
                Nous connectons voyageurs passionnés et guides locaux pour créer des expériences de voyage authentiques et inoubliables à travers l'Afrique.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-[#7d5a3e] rounded-2xl flex items-center justify-center">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-gray-900">Notre Mission</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Rendre le tourisme africain accessible, authentique et bénéfique pour tous. Nous croyons que le voyage peut transformer des vies et créer des ponts entre les cultures.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                En mettant directement en relation voyageurs et guides locaux, nous favorisons un tourisme responsable qui respecte l'environnement et valorise les communautés.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-[#7d5a3e] rounded-2xl flex items-center justify-center">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-gray-900">Notre Vision</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Devenir la plateforme de référence pour le tourisme local en Afrique, reconnue pour son impact social positif et la qualité exceptionnelle de ses expériences.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Nous voulons que chaque voyage devienne une aventure humaine enrichissante, où authenticité et découverte se rencontrent.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#f5f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Nos Valeurs</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Les principes qui guident chacune de nos actions et décisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl text-center hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#7d5a3e] text-white rounded-2xl mb-4">
                  {value.icon}
                </div>
                <h4 className="text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Pourquoi choisir WUTKOO ?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Des avantages qui font toute la différence pour votre expérience de voyage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex gap-6 p-8 bg-[#f5f0eb] rounded-2xl hover:bg-white hover:shadow-xl transition-all"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#7d5a3e] text-white rounded-2xl flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-3">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#f5f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Notre Équipe</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Des professionnels passionnés au service de votre expérience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-gray-900 mb-1">{member.name}</h4>
                  <p className="text-[#7d5a3e] font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#7d5a3e] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-6">Rejoignez l'aventure WUTKOO</h2>
          <p className="text-white/90 text-lg mb-8 leading-relaxed">
            Que vous soyez voyageur ou guide local, nous vous invitons à faire partie de notre communauté grandissante
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-white text-[#7d5a3e] rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-xl">
              Devenir guide partenaire
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-semibold">
              Explorer nos destinations
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
