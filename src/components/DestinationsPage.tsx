import { useState } from 'react';
import { Search, MapPin, Star, Filter, X } from 'lucide-react';
import { motion } from 'motion/react';

interface Destination {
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

interface DestinationsPageProps {
  onDestinationClick?: (destination: Destination) => void;
}

export function DestinationsPage({ onDestinationClick }: DestinationsPageProps = {}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const destinations: Destination[] = [
    {
      id: 1,
      name: "Marrakech",
      country: "Maroc",
      region: "Afrique du Nord",
      description: "La perle du sud marocain avec ses souks colorés, ses palais historiques et ses jardins luxuriants.",
      fullDescription: "Marrakech, surnommée la 'Perle du Sud', est une ville envoûtante où se mêlent traditions millénaires et modernité. Perdez-vous dans les ruelles sinueuses de la médina, classée au patrimoine mondial de l'UNESCO, et laissez-vous séduire par l'atmosphère unique de la place Jemaa el-Fna.",
      imageUrl: "https://images.unsplash.com/photo-1760681555326-bdc9170d14d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJyYWtlY2glMjBtb3JvY2NvJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1715270928292-07d4fd661808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwbWFycmFrZWNoJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2NTg0NjYzOHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1760681555326-bdc9170d14d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJyYWtlY2glMjBtb3JvY2NvJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1669005544311-1787b7fb935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjB0b3VyfGVufDF8fHx8MTc2NTcwNTgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1673709985879-ba098b960f27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwZGVzZXJ0JTIwc2FoYXJhfGVufDF8fHx8MTc2NTg0NjYzOXww&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 127,
      rating: 4.8,
      reviewCount: 892,
      price: 45000,
      type: "Culture",
      highlights: [
        "Visite guidée de la médina et des souks traditionnels",
        "Découverte des jardins de Majorelle et du palais Bahia",
        "Expérience culinaire avec cours de cuisine marocaine",
        "Excursion dans le désert du Sahara avec nuit en bivouac",
        "Exploration de l'architecture islamique ancestrale"
      ],
      bestTime: "Mars à Mai, Sept à Nov",
      duration: "3-5 jours",
      difficulty: "Facile"
    },
    {
      id: 2,
      name: "Zanzibar",
      country: "Tanzanie",
      region: "Afrique de l'Est",
      description: "Plages de sable blanc, eaux turquoise et culture swahilie unique sur l'île aux épices.",
      fullDescription: "Zanzibar est un archipel paradisiaque situé dans l'océan Indien, réputé pour ses plages immaculées, ses eaux cristallines et son riche patrimoine culturel. L'île combine parfaitement détente balnéaire et découvertes historiques dans la vieille ville de Stone Town.",
      imageUrl: "https://images.unsplash.com/photo-1621583628955-42fbc37bf424?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNofGVufDF8fHx8MTc2NTcwNTgyOHww&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1577455486223-089171b4572f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY1ODQ2NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1621583628955-42fbc37bf424?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNofGVufDF8fHx8MTc2NTcwNTgyOHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1758968507502-1ddea715ec49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm9ya2VsaW5nJTIwZGl2aW5nJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzY1NzA1ODMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1597499224930-8cbdad42ffd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXljaGVsbGVzJTIwdHJvcGljYWwlMjBpc2xhbmR8ZW58MXx8fHwxNzY1ODM2MDA0fDA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 89,
      rating: 4.9,
      reviewCount: 654,
      price: 58000,
      type: "Plage",
      highlights: [
        "Plongée et snorkeling dans les récifs coralliens",
        "Visite de Stone Town, patrimoine UNESCO",
        "Tour des plantations d'épices",
        "Croisière au coucher du soleil en boutre traditionnel",
        "Rencontre avec les tortues géantes de Prison Island"
      ],
      bestTime: "Juin à Octobre",
      duration: "5-7 jours",
      difficulty: "Facile"
    },
    {
      id: 3,
      name: "Île de Gorée",
      country: "Sénégal",
      region: "Afrique de l'Ouest",
      description: "Patrimoine mondial de l'UNESCO, lieu de mémoire et de culture au large de Dakar.",
      fullDescription: "L'île de Gorée est un lieu emblématique chargé d'histoire, située à quelques kilomètres de Dakar. Classée au patrimoine mondial de l'UNESCO, cette petite île colorée est un symbole fort de mémoire collective et offre une atmosphère paisible unique.",
      imageUrl: "https://images.unsplash.com/photo-1570651385727-84ef21168d93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwZ29yZWUlMjBpc2xhbmR8ZW58MXx8fHwxNjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1570651385727-84ef21168d93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwZ29yZWUlMjBpc2xhbmR8ZW58MXx8fHwxNjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1751708692623-44fe44b6bcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjBkYW5jZXxlbnwxfHx8fDE3NjU4MzYwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 64,
      rating: 4.7,
      reviewCount: 423,
      price: 25000,
      type: "Culture",
      highlights: [
        "Visite de la Maison des Esclaves et son émouvante porte du voyage sans retour",
        "Balade dans les ruelles colorées de l'île",
        "Découverte des galeries d'art et ateliers d'artistes locaux",
        "Déjeuner de poissons frais face à l'océan",
        "Musée historique et patrimoine culturel"
      ],
      bestTime: "Novembre à Mai",
      duration: "1 jour",
      difficulty: "Facile"
    },
    {
      id: 4,
      name: "Le Cap",
      country: "Afrique du Sud",
      region: "Afrique Australe",
      description: "Métropole cosmopolite entre océan et montagne, avec vignobles et faune exceptionnelle.",
      fullDescription: "Le Cap est une ville spectaculaire nichée entre l'océan Atlantique et la majestueuse Table Mountain. Cette destination offre un mélange unique de paysages époustouflants, de culture vibrante, de gastronomie raffinée et d'histoire fascinante.",
      imageUrl: "https://images.unsplash.com/photo-1686164085005-dfb5fba6dffb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHRvdXJpc218ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1529528070131-eda9f3e90919?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHNvdXRoJTIwYWZyaWNhfGVufDF8fHx8MTc2NTg0NjYzOXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1686164085005-dfb5fba6dffb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHRvdXJpc218ZW58MXx8fHwxNzY1NzA1ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1594491837471-bd439938f0b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMHNhZmFyaSUyMHdpbGRsaWZlfGVufDF8fHx8MTc2NTgzNjAwNHww&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 156,
      rating: 4.9,
      reviewCount: 1203,
      price: 72000,
      type: "Urbain",
      highlights: [
        "Ascension de la Table Mountain en téléphérique",
        "Route des vins dans les Winelands (Stellenbosch, Franschhoek)",
        "Safari et observation des pingouins à Boulders Beach",
        "Visite de Robben Island, prison de Nelson Mandela",
        "Découverte du Cap de Bonne-Espérance et Cape Point"
      ],
      bestTime: "Sept à Avril",
      duration: "5-7 jours",
      difficulty: "Facile"
    },
    {
      id: 5,
      name: "Essaouira",
      country: "Maroc",
      region: "Afrique du Nord",
      description: "Ville portuaire fortifiée, paradis des surfeurs et des amateurs d'art.",
      fullDescription: "Essaouira, ancienne Mogador, est une ville côtière authentique au charme bohème. Ses remparts face à l'Atlantique, ses ruelles blanches et bleues, et son atmosphère décontractée en font une destination prisée des artistes et voyageurs en quête d'authenticité.",
      imageUrl: "https://images.unsplash.com/photo-1763838546113-81c013af03b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwYmVhY2glMjBkZXN0aW5hdGlvbnxlbnwxfHx8fDE3NjU4MzYwMDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1763838546113-81c013af03b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwYmVhY2glMjBkZXN0aW5hdGlvbnxlbnwxfHx8fDE3NjU4MzYwMDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1683716641906-8a36948dd31f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYm9hdCUyMHN1bnNldCUyMG9jZWFufGVufDF8fHx8MTc2NTcwNzI5MXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1663167529628-4050fc9a15f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwZGVzZXJ0JTIwdHJhdmVsfGVufDF8fHx8MTc2NTcwMzMxMXww&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 73,
      rating: 4.6,
      reviewCount: 512,
      price: 38000,
      type: "Plage",
      highlights: [
        "Surf et kitesurf sur les plages ventées",
        "Visite de la médina fortifiée et ses remparts",
        "Découverte des ateliers d'artisans et galeries d'art",
        "Dégustation de poissons frais au port",
        "Excursion vers les îles Purpuraires"
      ],
      bestTime: "Avril à Octobre",
      duration: "2-3 jours",
      difficulty: "Facile"
    },
    {
      id: 6,
      name: "Parc du Serengeti",
      country: "Tanzanie",
      region: "Afrique de l'Est",
      description: "Réserve naturelle mondialement connue pour la grande migration et ses safaris exceptionnels.",
      fullDescription: "Le Serengeti est l'un des parcs nationaux les plus célèbres d'Afrique, offrant des safaris inoubliables au cœur de la savane. Témoin de la grande migration annuelle de millions de gnous et zèbres, c'est un spectacle naturel unique au monde.",
      imageUrl: "https://images.unsplash.com/photo-1594491837471-bd439938f0b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMHNhZmFyaSUyMHdpbGRsaWZlfGVufDF8fHx8MTc2NTgzNjAwNHww&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1500549158481-49dcc08a37ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMHNlcmVuZ2V0aSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU4NDY2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1594491837471-bd439938f0b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMHNhZmFyaSUyMHdpbGRsaWZlfGVufDF8fHx8MTc2NTgzNjAwNHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1763878119119-aff0820121fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMHRvdXJ8ZW58MXx8fHwxNjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 94,
      rating: 5.0,
      reviewCount: 1567,
      price: 125000,
      type: "Safari",
      highlights: [
        "Observation des Big Five (lion, éléphant, buffle, léopard, rhinocéros)",
        "Témoin de la grande migration des gnous",
        "Safari en montgolfière au lever du soleil",
        "Visite des villages Maasaï traditionnels",
        "Nuit en lodge de luxe dans la savane"
      ],
      bestTime: "Juin à Octobre (migration)",
      duration: "4-6 jours",
      difficulty: "Modéré"
    },
    {
      id: 7,
      name: "Seychelles",
      country: "Seychelles",
      region: "Océan Indien",
      description: "Archipel paradisiaque aux plages de rêve, eaux cristallines et biodiversité unique.",
      fullDescription: "Les Seychelles sont un archipel de 115 îles dispersées dans l'océan Indien, réputées pour leurs plages de sable blanc immaculé, leurs eaux turquoise et leur nature préservée. Un paradis tropical idéal pour la détente et les activités nautiques.",
      imageUrl: "https://images.unsplash.com/photo-1597499224930-8cbdad42ffd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXljaGVsbGVzJTIwdHJvcGljYWwlMjBpc2xhbmR8ZW58MXx8fHwxNzY1ODM2MDA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1597499224930-8cbdad42ffd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXljaGVsbGVzJTIwdHJvcGljYWwlMjBpc2xhbmR8ZW58MXx8fHwxNzY1ODM2MDA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1577455486223-089171b4572f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY1ODQ2NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1758968507502-1ddea715ec49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm9ya2VsaW5nJTIwZGl2aW5nJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzY1NzA1ODMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 118,
      rating: 4.9,
      reviewCount: 987,
      price: 145000,
      type: "Plage",
      highlights: [
        "Plongée dans les récifs coralliens préservés",
        "Découverte de la Vallée de Mai, forêt primaire UNESCO",
        "Observation des tortues géantes d'Aldabra",
        "Croisières entre les îles paradisiaques",
        "Séjour luxe dans des resorts écoresponsables"
      ],
      bestTime: "Avril à Mai, Oct à Nov",
      duration: "7-10 jours",
      difficulty: "Facile"
    },
    {
      id: 8,
      name: "Lac Rose",
      country: "Sénégal",
      region: "Afrique de l'Ouest",
      description: "Lagune unique aux eaux roses, destination incontournable près de Dakar.",
      fullDescription: "Le Lac Retba, plus connu sous le nom de Lac Rose, est un phénomène naturel fascinant situé à 30 km de Dakar. Ses eaux prennent une teinte rose unique due à une forte concentration en sel et à la présence d'une algue spécifique.",
      imageUrl: "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      gallery: [
        "https://images.unsplash.com/photo-1668647054289-c144505e71de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwdG91ciUyMHN1bnNldHxlbnwxfHx8fDE3NjU3MDU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1570651385727-84ef21168d93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwZ29yZWUlMjBpc2xhbmR8ZW58MXx8fHwxNjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1683716641906-8a36948dd31f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYm9hdCUyMHN1bnNldCUyMG9jZWFufGVufDF8fHx8MTc2NTcwNzI5MXww&ixlib=rb-4.1.0&q=80&w=1080"
      ],
      activitiesCount: 45,
      rating: 4.5,
      reviewCount: 334,
      price: 32000,
      type: "Nature",
      highlights: [
        "Observation du phénomène unique des eaux roses",
        "Baignade dans une eau 10 fois plus salée que la mer",
        "Rencontre avec les récolteurs de sel traditionnels",
        "Tour en pirogue traditionnelle",
        "Déjeuner de poissons grillés au bord du lac"
      ],
      bestTime: "Novembre à Juin",
      duration: "1 jour (demi-journée)",
      difficulty: "Très facile"
    }
  ];

  const countries = ['all', ...Array.from(new Set(destinations.map(d => d.country)))];
  const types = ['all', ...Array.from(new Set(destinations.map(d => d.type)))];

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === 'all' || dest.country === selectedCountry;
    const matchesType = selectedType === 'all' || dest.type === selectedType;
    
    return matchesSearch && matchesCountry && matchesType;
  });

  const handleDestinationClick = (destination: Destination) => {
    if (onDestinationClick) {
      onDestinationClick(destination);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1714829732360-ab1e863f4bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhY2glMjBib2F0JTIwdG91cmlzbXxlbnwxfHx8fDE3NjU3MDU4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Destinations"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white mb-6"
            >
              Explorez l'Afrique Authentique
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/90 text-xl mb-8 max-w-2xl mx-auto"
            >
              Découvrez des destinations uniques, des cultures fascinantes et des paysages à couper le souffle
            </motion.p>

            {/* Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-2xl p-4 max-w-2xl mx-auto"
            >
              <div className="flex items-center gap-4">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                  <Search className="w-5 h-5 text-[#7d5a3e]" />
                  <input 
                    type="text"
                    placeholder="Rechercher une destination..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-gray-800 placeholder-gray-400"
                  />
                </div>
                <button className="px-6 py-3 bg-[#7d5a3e] text-white rounded-xl hover:bg-[#5c4330] transition-all font-medium whitespace-nowrap">
                  Rechercher
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-[#f5f0eb] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              <Filter className="w-5 h-5" />
              Filtres
              {(selectedCountry !== 'all' || selectedType !== 'all') && (
                <span className="w-2 h-2 bg-[#7d5a3e] rounded-full"></span>
              )}
            </button>

            {showFilters && (
              <>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#7d5a3e] font-medium"
                >
                  <option value="all">Tous les pays</option>
                  {countries.filter(c => c !== 'all').map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>

                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#7d5a3e] font-medium"
                >
                  <option value="all">Tous les types</option>
                  {types.filter(t => t !== 'all').map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                {(selectedCountry !== 'all' || selectedType !== 'all') && (
                  <button
                    onClick={() => {
                      setSelectedCountry('all');
                      setSelectedType('all');
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-[#7d5a3e] transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Réinitialiser
                  </button>
                )}
              </>
            )}

            <div className="ml-auto text-gray-600 font-medium">
              {filteredDestinations.length} destination{filteredDestinations.length > 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={destination.imageUrl}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                    <span className="text-[#7d5a3e] text-sm font-semibold">{destination.type}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-gray-900 mb-1">{destination.name}</h3>
                      <div className="flex items-center gap-1 text-gray-600 text-sm">
                        <MapPin className="w-4 h-4" />
                        {destination.country}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {destination.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-gray-900">{destination.rating}</span>
                      <span className="text-gray-500 text-sm">({destination.reviewCount})</span>
                    </div>
                    <span className="text-gray-600 text-sm">{destination.activitiesCount} activités</span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-gray-500 text-xs">À partir de</p>
                      <p className="text-[#7d5a3e]" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        {destination.price.toLocaleString()} FCFA
                      </p>
                    </div>
                    <button 
                      onClick={() => handleDestinationClick(destination)}
                      className="px-6 py-2 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-all font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
                    >
                      Voir détails
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Aucune destination trouvée. Essayez d'autres critères de recherche.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}