import { useState } from "react";
import {
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  Phone,
  ArrowLeft
} from "lucide-react";

/* ============================
   Types
============================ */

interface SignupPageProps {
  onBack?: () => void;
  onLoginClick?: () => void;
}

interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

/* ============================
   Component
============================ */

export function SignupPage({
  onBack,
  onLoginClick
}: SignupPageProps = {}) {
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  /* ============================
     Handlers
  ============================ */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    console.log("Signup data:", formData);
  };

  const handleGoogleSignup = () => {
    console.log("Google signup");
  };

  /* ============================
     JSX
  ============================ */

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f0eb] to-white flex items-center justify-center px-4 py-12">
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

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-[#7d5a3e] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">W</span>
            </div>
            <span className="text-2xl font-bold text-[#7d5a3e]">WUTKOO</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">
            Créer un compte
          </h2>
          <p className="text-gray-600 text-sm">
            Rejoignez la communauté WUTKOO
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          {/* Google */}
          <button
            onClick={handleGoogleSignup}
            className="w-full flex items-center justify-center gap-3 py-3 bg-[#7d5a3e] text-white rounded-xl hover:bg-[#5c4330] transition mb-6"
          >
            S’inscrire avec Google
          </button>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">
                Ou avec email
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Names */}
            <div className="grid grid-cols-2 gap-4">
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Prénom"
                required
                className="input"
              />
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Nom"
                required
                className="input"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="icon" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@exemple.com"
                required
                className="input pl-11"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone className="icon" />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+221 XX XXX XX XX"
                className="input pl-11"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Mot de passe"
                required
                className="input pl-11 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="eye-btn"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Confirm */}
            <div className="relative">
              <Lock className="icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirmer mot de passe"
                required
                className="input pl-11 pr-12"
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="eye-btn"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {/* Terms */}
            <label className="flex gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={e => setAcceptTerms(e.target.checked)}
                required
              />
              J’accepte les conditions d’utilisation
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={!acceptTerms}
              className="w-full py-3 bg-[#7d5a3e] text-white rounded-xl hover:bg-[#5c4330] transition disabled:opacity-50"
            >
              Créer mon compte
            </button>
          </form>

          {/* Login */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Déjà un compte ?{" "}
            <button
              onClick={onLoginClick}
              className="text-[#7d5a3e] font-medium"
            >
              Se connecter
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
