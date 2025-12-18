import { ShieldCheck, Users, Heart, Headphones } from 'lucide-react';

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function Feature({ icon, title, description }: FeatureProps) {
  return (
    <div className="text-center group">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-[#f5f0eb] rounded-2xl mb-4 group-hover:bg-[#7d5a3e] transition-colors duration-300">
        <div className="text-[#7d5a3e] group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
      </div>
      <h4 className="text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export function WhyWutkoo() {
  const features = [
    {
      icon: <Users className="w-10 h-10" />,
      title: "Guides Locaux Certifiés",
      description: "Découvrez l'authenticité avec des guides passionnés et vérifiés, experts de leur région."
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Paiement Sécurisé",
      description: "Réservez en toute confiance avec notre système de paiement 100% sécurisé."
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Expériences Authentiques",
      description: "Vivez des moments uniques et immersifs au cœur des cultures africaines."
    },
    {
      icon: <Headphones className="w-10 h-10" />,
      title: "Support Client 24/7",
      description: "Notre équipe est disponible à tout moment pour vous accompagner dans votre voyage."
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            Pourquoi choisir WUTKOO ?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Nous mettons tout en œuvre pour vous offrir une expérience de voyage exceptionnelle et sans souci
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <Feature 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}