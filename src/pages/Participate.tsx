
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Users, 
  GraduationCap, 
  Coins 
} from 'lucide-react';

export default function Participate() {
  const types = [
    {
      title: "Beneficiária",
      description: "Meninas que estudam em escolas públicas e desejam participar das palestras, clubes de liderança e receber apoio.",
      icon: <GraduationCap size={40} />,
      color: "bg-pink-50 text-pink-600"
    },
    {
      title: "Voluntário",
      description: "Profissionais, palestrantes, oradores e mentores que desejam doar seu tempo e conhecimento para o projeto.",
      icon: <Users size={40} />,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Apoiador",
      description: "Empresas ou indivíduos que podem apoiar com infraestrutura, kits de higiene, absorventes ou recursos materiais.",
      icon: <Heart size={40} />,
      color: "bg-red-50 text-red-600"
    },
    {
      title: "Investidor",
      description: "Parceiros estratégicos que desejam investir financeiramente para expandir o alcance do projeto.",
      icon: <Coins size={40} />,
      color: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold mb-6">Como Participar</h1>
          <p className="text-xl text-gray-500">
            Existem diversas formas de fazer parte dessa transformação. Escolha a que mais ressoa com você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {types.map((type, i) => (
            <motion.div 
              key={type.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-[32px] bg-white border border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50 transition-all group"
            >
              <div className={`w-20 h-20 ${type.color} rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110`}>
                {type.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{type.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                {type.description}
              </p>
              <Link 
                to="/inscrever" 
                state={{ type: type.title }}
                className="inline-flex items-center space-x-2 font-bold text-gray-900 border-b-2 border-brand-orange pb-1 hover:text-brand-orange transition-colors"
              >
                <span>Inscrever-se como {type.title}</span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-[40px] p-12 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold mb-6">Ainda tem dúvidas?</h2>
          <p className="text-gray-500 text-lg mb-8 max-w-2xl">
            Entre em contato conosco para saber mais sobre como você ou sua organização podem colaborar com o projeto ADEJA em Luanda.
          </p>
          <a 
            href="mailto:contato@adeja.ao" 
            className="text-brand-orange font-bold text-xl hover:underline"
          >
            contato@adeja.ao
          </a>
        </div>
      </div>
    </div>
  );
}
