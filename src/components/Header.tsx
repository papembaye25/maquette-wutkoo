import { Search, User, Menu, Globe } from 'lucide-react';

interface HeaderProps {
  onLoginClick?: () => void;
  onSignupClick?: () => void;
  onLogoClick?: () => void;
  onDestinationsClick?: () => void;
  onActivitiesClick?: () => void;
  onAboutClick?: () => void;
  onContactClick?: () => void;
}

export function Header({ 
  onLoginClick, 
  onSignupClick, 
  onLogoClick,
  onDestinationsClick,
  onActivitiesClick,
  onAboutClick,
  onContactClick
}: HeaderProps = {}) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={onLogoClick}
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#7d5a3e' }}>
                <span className="text-white font-heading" style={{ fontSize: '1.5rem', fontWeight: '800' }}>W</span>
              </div>
              <span className="font-heading" style={{ color: '#7d5a3e', fontSize: '1.75rem', fontWeight: '700' }}>WUTKOO</span>
            </button>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            <button onClick={onLogoClick} className="text-gray-700 hover:text-[#7d5a3e] transition-colors font-medium">
              Accueil
            </button>
            <button onClick={onDestinationsClick} className="text-gray-700 hover:text-[#7d5a3e] transition-colors font-medium">
              Destinations
            </button>
            <button onClick={onActivitiesClick} className="text-gray-700 hover:text-[#7d5a3e] transition-colors font-medium">
              Activités
            </button>
            <a href="#guides" className="text-gray-700 hover:text-[#7d5a3e] transition-colors font-medium">
               Bateaux
            </a>
            <button onClick={onAboutClick} className="text-gray-700 hover:text-[#7d5a3e] transition-colors font-medium">
              À propos
            </button>
            <a href="#" className="text-gray-700 hover:text-[#7d5a3e] transition-colors font-medium">
              Blog
            </a>
            <button onClick={onContactClick} className="text-gray-700 hover:text-[#7d5a3e] transition-colors font-medium">
              Contact
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-[#7d5a3e] transition-colors">
              <Globe className="w-5 h-5" />
              <span className="font-medium">FR</span>
            </button>
            <button 
              onClick={onLoginClick}
              className="px-6 py-2 text-[#7d5a3e] border border-[#7d5a3e] rounded-lg hover:bg-[#f5f0eb] transition-colors font-medium"
            >
              Connexion
            </button>
            <button 
              onClick={onSignupClick}
              className="px-6 py-2 bg-[#7d5a3e] text-white rounded-lg hover:bg-[#5c4330] transition-colors font-medium"
            >
              Inscription
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}