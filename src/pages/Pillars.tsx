
import { motion } from 'motion/react';
import { UserCheck, Stethoscope, Briefcase } from 'lucide-react';

export default function Pillars() {
  const pillars = [
    {
      id: "4.1",
      title: "Identidade e Autoestima",
      description: "Sessões focadas no valor da mulher, construção da autoconfiança, importância de saber dizer 'não' e desenvolvimento de uma mentalidade forte e determinada.",
      icon: <UserCheck size={48} />,
      items: ["Valor da mulher", "Autoconfiança", "Mentalidade forte", "Saber dizer não"]
    },
    {
      id: "4.2",
      title: "Educação e Dignidade Feminina",
      description: "Orientação sobre saúde íntima, auto-cuidado, quebra de tabus e importância da higiene menstrual como parte da dignidade da mulher.",
      icon: <Stethoscope size={48} />,
      items: ["Saúde íntima", "Auto-cuidado", "Quebra de tabus", "Higiene menstrual"]
    },
    {
      id: "4.3",
      title: "Posicionamento e Futuro",
      description: "Incentivo à definição de metas, orientação vocacional, empreendedorismo feminino e encaminhamento para centros de formação profissional.",
      icon: <Briefcase size={48} />,
      items: ["Definição de metas", "Orientação vocacional", "Empreendedorismo", "Formação profissional"]
    }
  ];

  return (
    <div className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold mb-6">Pilares do Projeto</h1>
          <p className="text-xl text-gray-500">
            Nossa abordagem é holística, focando no desenvolvimento pessoal, saúde e capacitação técnica.
          </p>
        </div>

        <div className="space-y-32">
          {pillars.map((pillar, i) => (
            <motion.div 
              key={pillar.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row items-center gap-16 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 w-full">
                <div className="inline-flex items-center space-x-2 text-brand-orange font-bold text-lg mb-4">
                  <span className="w-8 h-px bg-brand-orange" />
                  <span>Pilar {pillar.id}</span>
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-8">{pillar.title}</h2>
                <div className="p-1 w-24 h-2 rounded-full bg-orange-gradient mb-8" />
                <p className="text-xl text-gray-600 leading-relaxed mb-12">
                  {pillar.description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {pillar.items.map(item => (
                    <div key={item} className="flex items-center space-x-3 text-gray-700 font-medium">
                      <div className="w-2 h-2 rounded-full bg-brand-orange" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex-1 w-full flex justify-center">
                <div className="relative group">
                  <div className="absolute inset-0 bg-orange-gradient rounded-[40px] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
                  <div className="w-80 h-96 relative bg-white border border-gray-100 shadow-xl rounded-[40px] flex items-center justify-center text-brand-orange overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 -mr-16 -mt-16 rounded-full" />
                    <div className="scale-[2] pointer-events-none opacity-10 blur-[1px]">
                      {pillar.icon}
                    </div>
                    <div className="relative z-10 scale-[1.5] drop-shadow-sm">
                      {pillar.icon}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
