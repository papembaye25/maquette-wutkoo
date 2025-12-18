import { useState } from 'react';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { DestinationCard } from './components/DestinationCard';
import { ActivityCard } from './components/ActivityCard';
import { GuideCard } from './components/GuideCard';
import { WhyWutkoo } from './components/WhyWutkoo';
import { TestimonialCard } from './components/TestimonialCard';
import { Footer } from './components/Footer';
import { SearchPage } from './components/SearchPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { DestinationsPage } from './components/DestinationsPage';
import { DestinationDetailPage } from './components/DestinationDetailPage';
import { ActivitiesPage } from './components/ActivitiesPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';

type Page = 'home' | 'search' | 'login' | 'signup' | 'destinations' | 'destination-detail' | 'activities' | 'about' | 'contact';

interface DestinationData {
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
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDestination, setSelectedDestination] = useState<DestinationData | null>(null);
  const [searchParams, setSearchParams] = useState({
    destination: '',
    activity: '',
    date: ''
  });

  const handleSearch = (destination: string, activity: string, date: string) => {
    setSearchParams({ destination, activity, date });
    setCurrentPage('search');
  };

  const handleDestinationClick = (destination: DestinationData) => {
    setSelectedDestination(destination);
    setCurrentPage('destination-detail');
  };

  // Destinations data
  const destinations: DestinationData[] = [
    {
      id: 1,
      name: "Marrakech",
      country: "Maroc",
      region: "Région de Marrakech-Tensift-Al Haouz",
      description: "Marrakech, la perle rouge du Maroc, est une ville historique et culturelle riche en histoire et en architecture.",
      fullDescription: "Marrakech, la perle rouge du Maroc, est une ville historique et culturelle riche en histoire et en architecture. Elle est célèbre pour ses palais historiques, ses jardins suspendus et ses souks colorés. Les visiteurs peuvent découvrir la Médina, un patrimoine mondial de l'UNESCO, où les ruelles étroites sont bordées par des boutiques et des ateliers d'artisanat traditionnel. Marrakech est également connue pour ses festivals et ses marchés, où les visiteurs peuvent acheter des produits locaux et des souvenirs uniques.",
      imageUrl: "https://images.unsplash.com/photo-1760681555326-bdc9170d14d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJyYWtlY2glMjBtb3JvY2NvJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1760681555326-bdc9170d14d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJyYWtlY2glMjBtb3JvY2NvJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1669005544311-1787b7fb935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjB0b3VyfGVufDF8fHx8MTc2NTcwNTgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1664312572933-0563f14484a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3QlMjB0cmF2ZWxlcnxlbnwxfHx8fDE3NjU3MDU4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 127,
      rating: 4.8,
      reviewCount: 256,
      price: 50000,
      type: "Ville historique",
      highlights: ["Palais Bahia", "Jardin Majorelle", "Souk des Épices"],
      bestTime: "Tout au long de l'année",
      duration: "1-3 jours",
      difficulty: "Facile"
    },
    {
      id: 2,
      name: "Zanzibar",
      country: "Tanzanie",
      region: "Région de Zanzibar",
      description: "Zanzibar est un archipel magnifique connu pour ses plages paradisiaques et sa culture riche.",
      fullDescription: "Zanzibar est un archipel magnifique connu pour ses plages paradisiaques et sa culture riche. Il est composé de deux îles principales : Unguja (ou Zanzibar) et Pemba. Les visiteurs peuvent profiter de belles plages comme la plage de Nungwi ou de la plage de Kendwa, où les plages sont bordées par des palmeraies et des mangroves. Zanzibar est également célèbre pour sa culture arabe et sa cuisine, notamment les plats de poisson grillé et les pâtisseries locales. Les visiteurs peuvent visiter la ville de Stone Town, un patrimoine mondial de l'UNESCO, où les bâtiments coloniaux et les mosquées historiques se mêlent à des boutiques et des restaurants colorés.",
      imageUrl: "https://images.unsplash.com/photo-1621583628955-42fbc37bf424?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNofGVufDF8fHx8MTc2NTcwNTgyOHww&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1621583628955-42fbc37bf424?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNofGVufDF8fHx8MTc2NTcwNTgyOHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1763878119119-aff0820121fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMHRvdXJ8ZW58MXx8fHwxNjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 89,
      rating: 4.9,
      reviewCount: 312,
      price: 45000,
      type: "Archipel",
      highlights: ["Plage de Nungwi", "Safari wildlife", "Tour en bateau"],
      bestTime: "Janvier à Mars",
      duration: "2-5 jours",
      difficulty: "Facile"
    },
    {
      id: 3,
      name: "Gorée",
      country: "Sénégal",
      region: "Région de Dakar",
      description: "Gorée est une petite île historique célèbre pour son patrimoine lié à l'histoire de l'esclavage.",
      fullDescription: "Gorée est une petite île historique célèbre pour son patrimoine lié à l'histoire de l'esclavage. Elle est située à environ 3 km de Dakar et est devenue un symbole de la résistance et de la mémoire de l'esclavage. Les visiteurs peuvent visiter la Maison des Esclaves, un musée qui raconte l'histoire de l'esclavage et de la résistance. Gorée est également connue pour ses plages pittoresques et son architecture coloniale. Les visiteurs peuvent profiter d'une promenade sur l'île et découvrir les sites historiques et culturels.",
      imageUrl: "https://images.unsplash.com/photo-1570651385727-84ef21168d93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwZ29yZWUlMjBpc2xhbmR8ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1570651385727-84ef21168d93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwZ29yZWUlMjBpc2xhbmR8ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbG9jYWwlMjBndWlkZXxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 64,
      rating: 4.7,
      reviewCount: 198,
      price: 30000,
      type: "Île historique",
      highlights: ["Maison des Esclaves", "Plage de Gorée", "Promenade sur l'île"],
      bestTime: "Tout au long de l'année",
      duration: "1-2 jours",
      difficulty: "Facile"
    },
    {
      id: 4,
      name: "Le Cap",
      country: "Afrique du Sud",
      region: "Région de Cape Town",
      description: "Le Cap est une ville pittoresque avec des plages magnifiques et une histoire riche.",
      fullDescription: "Le Cap est une ville pittoresque avec des plages magnifiques et une histoire riche. Elle est célèbre pour ses plages comme la plage de Camps Bay et la plage de Clifton, où les plages sont bordées par des rochers et des falaises. Le Cap est également connue pour ses sites historiques et culturels, notamment la Table Mountain, un site naturel unique qui offre une vue panoramique sur la ville. Les visiteurs peuvent profiter de randonnées, de visites guidées et de activités nautiques. Le Cap est également un centre culturel et gastronomique, avec de nombreux restaurants et galeries d'art.",
      imageUrl: "https://images.unsplash.com/photo-1686164085005-dfb5fba6dffb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHRvdXJpc218ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1686164085005-dfb5fba6dffb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHRvdXJpc218ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbG9jYWwlMjBndWlkZXxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 156,
      rating: 4.9,
      reviewCount: 420,
      price: 60000,
      type: "Ville côtière",
      highlights: ["Table Mountain", "Plage de Camps Bay", "Randonnée"],
      bestTime: "Juin à Août",
      duration: "3-5 jours",
      difficulty: "Facile"
    }
  ];

  // Activities data
  const activities = [
    {
      title: "Plongée sous-marine à Zanzibar",
      location: "Zanzibar, Tanzanie",
      price: 55000,
      rating: 4.9,
      reviewCount: 234,
      duration: "4h",
      groupSize: "Max 8",
      imageUrl: "https://images.unsplash.com/photo-1758968507502-1ddea715ec49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm9ya2VsaW5nJTIwZGl2aW5nJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzY1NzA1ODMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Safari wildlife au coucher du soleil",
      location: "Serengeti, Tanzanie",
      price: 78000,
      rating: 5.0,
      reviewCount: 189,
      duration: "6h",
      groupSize: "Max 6",
      imageUrl: "https://images.unsplash.com/photo-1763878119119-aff0820121fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMHRvdXJ8ZW58MXx8fHwxNjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Tour en bateau traditionnel au coucher du soleil",
      location: "Lac Rose, Sénégal",
      price: 29000,
      rating: 4.8,
      reviewCount: 156,
      duration: "3h",
      groupSize: "Max 12",
      imageUrl: "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Découverte culturelle et artisanat local",
      location: "Marrakech, Maroc",
      price: 42000,
      rating: 4.7,
      reviewCount: 203,
      duration: "5h",
      groupSize: "Max 10",
      imageUrl: "https://images.unsplash.com/photo-1669005544311-1787b7fb935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjB0b3VyfGVufDF8fHx8MTc2NTcwNTgzMXww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  // Guides data
  const guides = [
    {
      name: "Amadou Diallo",
      specialty: "Guide nautique & pêche traditionnelle",
      location: "Dakar, Sénégal",
      rating: 4.9,
      reviewCount: 142,
      certified: true,
      languages: ["Français", "Wolof", "Anglais"],
      imageUrl: "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbG9jYWwlMjBndWlkZXxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Fatima Hassan",
      specialty: "Tours culturels & gastronomie",
      location: "Marrakech, Maroc",
      rating: 5.0,
      reviewCount: 198,
      certified: true,
      languages: ["Français", "Arabe", "Anglais"],
      imageUrl: "https://images.unsplash.com/photo-1664312572933-0563f14484a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3QlMjB0cmF2ZWxlcnxlbnwxfHx8fDE3NjU3MDU4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Kofi Mensah",
      specialty: "Safari & observation faune sauvage",
      location: "Accra, Ghana",
      rating: 4.8,
      reviewCount: 176,
      certified: true,
      languages: ["Anglais", "Akan", "Français"],
      imageUrl: "https://images.unsplash.com/photo-1714829732360-ab1e863f4bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhY2glMjBib2F0JTIwdG91cmlzbXxlbnwxfHx8fDE3NjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: "Sophie Martin",
      location: "Paris, France",
      rating: 5,
      comment: "Une expérience incroyable ! Le guide était passionné et très professionnel. J'ai découvert le vrai Sénégal, loin des circuits touristiques classiques.",
      imageUrl: "https://images.unsplash.com/photo-1664312572933-0563f14484a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3QlMjB0cmF2ZWxlcnxlbnwxfHx8fDE3NjU3MDU4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      activity: "Tour en pirogue"
    },
    {
      name: "Thomas Dubois",
      location: "Lyon, France",
      rating: 5,
      comment: "La plateforme est très facile à utiliser. J'ai réservé un safari en quelques clics. Le paiement était sécurisé et le guide vraiment exceptionnel !",
      imageUrl: "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbG9jYWwlMjBndWlkZXxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      activity: "Safari Tanzanie"
    },
    {
      name: "Marie Leclerc",
      location: "Bruxelles, Belgique",
      rating: 5,
      comment: "WUTKOO m'a permis de vivre des moments authentiques au Maroc. Les guides locaux connaissent tous les secrets de leur région. Je recommande à 100% !",
      imageUrl: "https://images.unsplash.com/photo-1714829732360-ab1e863f4bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhY2glMjBib2F0JTIwdG91cmlzbXxlbnwxfHx8fDE3NjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      activity: "Tour culturel Marrakech"
    }
  ];

  // Render different pages based on currentPage state
  if (currentPage === 'login') {
    return (
      <LoginPage 
        onBack={() => setCurrentPage('home')}
        onSignupClick={() => setCurrentPage('signup')}
      />
    );
  }

  if (currentPage === 'signup') {
    return (
      <SignupPage 
        onBack={() => setCurrentPage('home')}
        onLoginClick={() => setCurrentPage('login')}
      />
    );
  }

  if (currentPage === 'search') {
    return (
      <>
        <Header 
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
          onLogoClick={() => setCurrentPage('home')}
          onDestinationsClick={() => setCurrentPage('destinations')}
          onActivitiesClick={() => setCurrentPage('activities')}
          onAboutClick={() => setCurrentPage('about')}
          onContactClick={() => setCurrentPage('contact')}
        />
        <SearchPage 
          initialDestination={searchParams.destination}
          initialActivity={searchParams.activity}
          initialDate={searchParams.date}
        />
        <Footer />
      </>
    );
  }

  if (currentPage === 'destinations') {
    return (
      <>
        <Header 
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
          onLogoClick={() => setCurrentPage('home')}
          onDestinationsClick={() => setCurrentPage('destinations')}
          onActivitiesClick={() => setCurrentPage('activities')}
          onAboutClick={() => setCurrentPage('about')}
          onContactClick={() => setCurrentPage('contact')}
        />
        <DestinationsPage onDestinationClick={handleDestinationClick} />
        <Footer />
      </>
    );
  }

  if (currentPage === 'destination-detail') {
    return (
      <>
        <Header 
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
          onLogoClick={() => setCurrentPage('home')}
          onDestinationsClick={() => setCurrentPage('destinations')}
          onActivitiesClick={() => setCurrentPage('activities')}
          onAboutClick={() => setCurrentPage('about')}
          onContactClick={() => setCurrentPage('contact')}
        />
        <DestinationDetailPage 
          destination={selectedDestination!}
          onBack={() => setCurrentPage('destinations')}
        />
        <Footer />
      </>
    );
  }

  if (currentPage === 'activities') {
    return (
      <>
        <Header 
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
          onLogoClick={() => setCurrentPage('home')}
          onDestinationsClick={() => setCurrentPage('destinations')}
          onActivitiesClick={() => setCurrentPage('activities')}
          onAboutClick={() => setCurrentPage('about')}
          onContactClick={() => setCurrentPage('contact')}
        />
        <ActivitiesPage />
        <Footer />
      </>
    );
  }

  if (currentPage === 'about') {
    return (
      <>
        <Header 
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
          onLogoClick={() => setCurrentPage('home')}
          onDestinationsClick={() => setCurrentPage('destinations')}
          onActivitiesClick={() => setCurrentPage('activities')}
          onAboutClick={() => setCurrentPage('about')}
          onContactClick={() => setCurrentPage('contact')}
        />
        <AboutPage />
        <Footer />
      </>
    );
  }

  if (currentPage === 'contact') {
    return (
      <>
        <Header 
          onLoginClick={() => setCurrentPage('login')}
          onSignupClick={() => setCurrentPage('signup')}
          onLogoClick={() => setCurrentPage('home')}
          onDestinationsClick={() => setCurrentPage('destinations')}
          onActivitiesClick={() => setCurrentPage('activities')}
          onAboutClick={() => setCurrentPage('about')}
          onContactClick={() => setCurrentPage('contact')}
        />
        <ContactPage />
        <Footer />
      </>
    );
  }

  // Home Page
  return (
    <div className="min-h-screen bg-white">
      <Header 
        onLoginClick={() => setCurrentPage('login')}
        onSignupClick={() => setCurrentPage('signup')}
        onLogoClick={() => setCurrentPage('home')}
        onDestinationsClick={() => setCurrentPage('destinations')}
        onActivitiesClick={() => setCurrentPage('activities')}
        onAboutClick={() => setCurrentPage('about')}
        onContactClick={() => setCurrentPage('contact')}
      />
      
      <HeroCarousel onSearch={handleSearch} />

      {/* Destinations Section */}
      <section id="destinations" className="py-32 bg-[#f5f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Destinations Populaires</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explorez les plus belles destinations d'Afrique avec nos guides locaux experts
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((destination, index) => (
              <DestinationCard 
                key={index}
                {...destination}
                onClick={() => handleDestinationClick(destination)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activites" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Activités Recommandées</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Des expériences uniques et authentiques sélectionnées pour vous
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map((activity, index) => (
              <ActivityCard 
                key={index}
                {...activity}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage('search')}
              className="px-8 py-3 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium"
            >
              Voir toutes les activités
            </button>
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section id="guides" className="py-32 bg-[#f5f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Guides & Propriétaires en Vedette</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Rencontrez nos guides certifiés et propriétaires de bateaux passionnés
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, index) => (
              <GuideCard 
                key={index}
                {...guide}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium">
              Découvrir tous les guides
            </button>
          </div>
        </div>
      </section>

      {/* Why WUTKOO Section */}
      <WhyWutkoo />

      {/* Testimonials Section */}
      <section className="py-32 bg-[#f5f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Ce que disent nos voyageurs</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Des milliers de voyageurs satisfaits partagent leurs expériences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index}
                {...testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#7d5a3e] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-6">
            Prêt à vivre une aventure inoubliable ?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Rejoignez des milliers de voyageurs qui ont déjà découvert l'Afrique authentique avec WUTKOO
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setCurrentPage('search')}
              className="px-8 py-4 bg-white text-[#7d5a3e] rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-xl"
            >
              Commencer à explorer
            </button>
            <button 
              onClick={() => setCurrentPage('signup')}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-semibold"
            >
              Devenir guide
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}