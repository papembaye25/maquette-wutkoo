import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onBack?: () => void;
  onSignupClick?: () => void;
}

export function LoginPage({ onBack, onSignupClick }: LoginPageProps = {}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f0eb] to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Back */}
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-[#7d5a3e] mb-6"
          >
            <ArrowLeft size={20} />
            Retour
          </button>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-xl bg-[#7d5a3e] flex items-center justify-center">
              <span className="text-white text-2xl font-bold">W</span>
            </div>
            <span className="text-2xl font-bold text-[#7d5a3e]">WUTKOO</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Connexion</h2>
          <p className="text-gray-600 text-sm">Accédez à votre compte</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          {/* Google */}
          <button
            type="button"
            className="w-full h-12 flex items-center justify-center gap-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition mb-6"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
            Continuer avec Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-sm text-gray-500">ou</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="text-sm text-gray-700 font-medium mb-1 block">
                Email
              </label>
              <div className="flex items-center h-12 border border-gray-200 rounded-xl px-3 focus-within:ring-2 focus-within:ring-[#7d5a3e]">
                <Mail className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemple@email.com"
                  className="flex-1 outline-none text-sm"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-gray-700 font-medium mb-1 block">
                Mot de passe
              </label>
              <div className="flex items-center h-12 border border-gray-200 rounded-xl px-3 focus-within:ring-2 focus-within:ring-[#7d5a3e]">
                <Lock className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="flex-1 outline-none text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="ml-2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#7d5a3e]"
                />
                Se souvenir de moi
              </label>
              <a href="#" className="text-[#7d5a3e] hover:underline">
                Mot de passe oublié
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full h-12 bg-[#7d5a3e] text-white rounded-xl hover:bg-[#5c4330] transition font-medium"
            >
              Se connecter
            </button>
          </form>

          {/* Signup */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Pas encore de compte ?{' '}
            <button
              onClick={onSignupClick}
              className="text-[#7d5a3e] font-medium hover:underline"
            >
              Créer un compte
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-6">
          En vous connectant, vous acceptez nos Conditions et notre Politique de confidentialité.
        </p>
      </div>
    </div>
  );
}
