import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#5c4330] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-[#7d5a3e] rounded-lg flex items-center justify-center">
                <span className="text-white font-heading" style={{ fontSize: '1.5rem', fontWeight: '800' }}>W</span>
              </div>
              <span className="font-heading text-white" style={{ fontSize: '1.75rem', fontWeight: '700' }}>WUTKOO</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              La première plateforme de mise en relation entre guides touristiques, propriétaires de bateaux et voyageurs en Afrique.
            </p>
            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-[#7d5a3e] rounded-full flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-[#7d5a3e] rounded-full flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-[#7d5a3e] rounded-full flex items-center justify-center transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-[#7d5a3e] rounded-full flex items-center justify-center transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Discover Column */}
          <div>
            <h5 className="text-white mb-6">Découvrir</h5>
            <ul className="space-y-3">
              <li>
                <a href="#destinations" className="text-white/80 hover:text-white text-sm transition-colors flex items-center gap-2">
                  Destinations populaires
                </a>
              </li>
              <li>
                <a href="#activites" className="text-white/80 hover:text-white text-sm transition-colors flex items-center gap-2">
                  Activités
                </a>
              </li>
              <li>
                <a href="#guides" className="text-white/80 hover:text-white text-sm transition-colors flex items-center gap-2">
                  Guides certifiés
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors flex items-center gap-2">
                  Propriétaires de bateaux
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors flex items-center gap-2">
                  Blog & Actualités
                </a>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h5 className="text-white mb-6">Support & Aide</h5>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  Centre d'aide
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  Comment ça marche
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  Politique d'annulation
                </a>
              </li>
              
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  Assurance voyage
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h5 className="text-white mb-6">Nous Contacter</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/80 text-sm">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Parcelles Assainies<br />Dakar, Sénégal</span>
              </li>
              <li className="flex items-center gap-3 text-white/80 text-sm">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+221331234567" className="hover:text-white">+221 33 123 45 67</a>
              </li>
              <li className="flex items-center gap-3 text-white/80 text-sm">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:contact@wutkoo.com" className="hover:text-white">contact@wutkoo.com</a>
              </li>
            </ul>

            {/* Language Selector */}
            <div className="mt-6">
              <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm">
                <Globe className="w-4 h-4" />
                <span>Français (FR)</span>
                <span>Anglais(EN)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © 2025 WUTKOO. Tous droits réservés.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                Mentions légales
              </a>
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                Conditions générales
              </a>
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}