
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Heart, Users, GraduationCap, HandHeart } from 'lucide-react';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-12">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] orange-gradient opacity-10 blur-[130px] rounded-full -translate-y-1/2 translate-x-1/4" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <span className="inline-block px-4 py-1.5 bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-widest rounded-full mb-8">
                Secretariado Provincial de Luanda
              </span>
              <h1 className="text-[72px] md:text-[92px] font-bold mb-8 text-slate-900 leading-[0.95] tracking-tighter">
                Menina Hoje,<br />
                <span className="text-orange-gradient italic">Líder Amanhã</span>
              </h1>
              <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl">
                Empoderando jovens talentos femininos através da educação, liderança e autoconhecimento para transformar o futuro da nossa sociedade.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link 
                  to="/inscrever" 
                  className="px-10 py-5 orange-gradient text-white rounded-full font-black text-xl flex items-center justify-center card-shadow hover:scale-105 transition-all active:scale-95 shadow-xl shadow-orange-500/30"
                >
                  Inscrever-se Agora
                </Link>
                <Link 
                  to="/sobre" 
                  className="px-10 py-5 bg-white border-2 border-slate-300 text-slate-900 rounded-full font-black text-xl flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-all shadow-md"
                >
                  Saiba Mais
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 space-y-6 pl-0 lg:pl-8"
            >
              <div className="glass p-10 rounded-[40px] card-shadow border-l-4 border-l-brand-orange">
                <h3 className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-4">Nosso Impacto</h3>
                <div className="text-6xl font-light mb-4 text-slate-900">1.200+</div>
                <p className="text-slate-500 text-base leading-relaxed">
                  Meninas transformadas por nossos projetos de mentoria e educação em todo o país.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-8 rounded-3xl group hover:bg-white hover:shadow-xl transition-all">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6 text-brand-orange">
                    <GraduationCap size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Educação</h4>
                  <p className="text-xs text-slate-400 leading-tight">Bolsas e suporte acadêmico exclusivo.</p>
                </div>
                <div className="bg-slate-50 p-8 rounded-3xl group hover:bg-white hover:shadow-xl transition-all">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6 text-brand-orange">
                    <Heart size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Autoestima</h4>
                  <p className="text-xs text-slate-400 leading-tight">Workshops de inteligência emocional.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Call to Action */}
      <section className="py-24 bg-gray-900 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-orange/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                Junte-se a nós para construir o <span className="text-brand-orange">Amanhã</span>.
              </h2>
              <p className="text-gray-400 text-lg mb-12 max-w-lg">
                Seja como voluntário, apoiador ou investidor, sua contribuição ajuda a transformar vidas e criar novas lideranças femininas em Luanda.
              </p>
              <Link 
                to="/participar" 
                className="group inline-flex items-center space-x-3 text-white font-semibold text-lg"
              >
                <span>Descubra como ajudar</span>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                  <ChevronRight size={20} />
                </div>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square bg-orange-gradient rounded-3xl rotate-3 absolute inset-0 opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=1000" 
                alt="Community meeting"
                className="rounded-3xl shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
