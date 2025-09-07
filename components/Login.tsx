
import React, { useState } from 'react';

const VeoLogo: React.FC = () => (
    <div className="flex items-center justify-center space-x-3 mb-4">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L24.899 15.101H40L27.5505 24.4385L32.4495 39.5395L20 30.201L7.55051 39.5395L12.4495 24.4385L0 15.101H15.101L20 0Z" fill="url(#paint0_linear_1_2)"/>
            <defs>
                <linearGradient id="paint0_linear_1_2" x1="20" y1="0" x2="20" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0dc9bd"/>
                    <stop offset="1" stopColor="#02cf4a"/>
                </linearGradient>
            </defs>
        </svg>
        <span className="text-3xl font-bold text-white tracking-wider">VEO Packs</span>
    </div>
);

interface LoginProps {
  onLoginSuccess: (user: { email: string; name: string }) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('seu@email.com');
  const [password, setPassword] = useState('password');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation, in a real app this would be an API call
    if (email && password) {
      // Mock user data
      const userName = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '');
      const capitalizedUserName = userName.charAt(0).toUpperCase() + userName.slice(1);
      
      onLoginSuccess({ email, name: capitalizedUserName });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark p-4">
      <div className="w-full max-w-md bg-[#16161d] p-8 rounded-2xl shadow-[0_0_40px_rgba(13,201,189,0.3)] border border-white/10">
        <VeoLogo />
        <p className="text-center text-brand-subtext mb-8">
          Digite seu e-mail e senha para acessar o pack 🔥
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-brand-subtext mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-3 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all duration-300"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-brand-subtext mb-2">
              Senha
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-3 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all duration-300"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center py-3 px-4 rounded-lg font-semibold text-white transition-all duration-300 ease-in-out bg-gradient-to-r from-brand-teal to-brand-green hover:from-brand-teal-hover hover:to-brand-green-hover transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-teal"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;