
import { Routes, Route, Link, useLocation, Navigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { 
  Menu, X, LayoutDashboard, LogOut, ChevronRight, 
  Heart, Users, GraduationCap, HandHeart, Send, Search,
  CheckCircle, XCircle, Trash2, Edit, Filter, User
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Pillars from './pages/Pillars';
import Participate from './pages/Participate';
import RegisterForm from './pages/RegisterForm';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Pilares', path: '/pilares' },
    { name: 'Participar', path: '/participar' },
    { name: 'Inscrever-se', path: '/inscrever', highlight: true },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3">
            <img src="/src/assets/logo.svg" alt="Menina Hoje, Líder Amanhã" className="h-12 w-auto" onError={(e) => {
              // Fallback if logo not found
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }} />
            <div className="hidden flex items-center space-x-3">
              <div className="w-10 h-10 orange-gradient rounded-full flex items-center justify-center">
                 <div className="w-5 h-5 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="font-sans font-bold text-xl tracking-tight text-slate-900">
                MH<span className="text-brand-orange underline underline-offset-4 decoration-2">LA</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold transition-all ${
                  link.highlight
                    ? 'px-6 py-2.5 orange-gradient text-white rounded-full card-shadow hover:scale-105 active:scale-95 shadow-lg'
                    : location.pathname === link.path
                    ? 'text-brand-orange border-b-2 border-brand-orange pb-1'
                    : 'text-slate-800 hover:text-brand-orange'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-lg font-bold ${
                    location.pathname === link.path ? 'text-brand-orange' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-white border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 orange-gradient rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">MH</span>
              </div>
              <span className="font-display font-bold text-lg text-white">
                Menina Hoje, <span className="text-brand-orange">Líder Amanhã</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Um movimento de dignidade, conhecimento e esperança para o futuro da mulher angolana.
              Promovendo o empoderamento feminino nas escolas públicas de Luanda.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-xs">Links Rápidos</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/sobre" className="hover:text-brand-orange transition-colors">Sobre o Projeto</Link></li>
              <li><Link to="/pilares" className="hover:text-brand-orange transition-colors">Pilares</Link></li>
              <li><Link to="/participar" className="hover:text-brand-orange transition-colors">Como Participar</Link></li>
              <li><Link to="/inscrever" className="hover:text-brand-orange transition-colors">Inscrições</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-xs">Admin</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/admin" className="hover:text-brand-orange flex items-center space-x-2 transition-colors">
                <LayoutDashboard size={14} /> <span>Acesso Restrito</span>
              </Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 Associação para o Desenvolvimento da Juventude de Angola (ADEJA).</p>
          <p className="mt-4 md:mt-0 font-bold uppercase tracking-widest text-[10px]">Secretariado Provincial de Luanda</p>
        </div>
      </div>
    </footer>
  );
}

function PageLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/pilares" element={<Pillars />} />
        <Route path="/participar" element={<Participate />} />
        <Route path="/inscrever" element={<RegisterForm />} />
      </Route>
      
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
