
import { motion } from 'motion/react';
import { Target, Heart, Shield, Lightbulb } from 'lucide-react';

export default function About() {
  const objectives = [
    "Fortalecer a autoestima e identidade das meninas",
    "Ensinar posicionamento, liderança e autoconfiança",
    "Orientar sobre higiene e saúde feminina",
    "Distribuir absorventes às meninas em situação de vulnerabilidade",
    "Encaminhar jovens para programas de formação profissional",
    "Incentivar metas, sonhos e independência financeira"
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-24"
        >
          <h1 className="text-5xl font-bold mb-8 text-gray-900 border-l-8 border-brand-orange pl-8">
            Sobre o <br />
            <span className="text-brand-orange italic">Projeto</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Este projeto nasce do desejo profundo de transformar vidas através do empoderamento feminino. 
            Mais do que falar sobre higiene menstrual, queremos formar meninas conscientes do seu valor, 
            fortes na sua identidade e preparadas para ocupar o seu lugar na sociedade com dignidade, confiança e propósito.
          </p>
          <p className="text-xl text-gray-600 leading-relaxed">
            Acreditamos que quando uma menina é fortalecida emocionalmente, educada e apoiada, ela não apenas muda o seu destino, mas influencia positivamente toda a sua comunidade.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-24">
          <div className="space-y-12">
            <div className="bg-orange-50 p-10 rounded-[40px] border border-orange-100">
              <div className="flex items-center space-x-4 mb-6">
                <Target className="text-brand-orange" size={32} />
                <h2 className="text-3xl font-bold text-gray-900">Objetivo Geral</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Promover o empoderamento feminino nas escolas públicas, através de palestras educativas, 
                orientação sobre saúde e dignidade feminina, desenvolvimento de autoestima, 
                posicionamento social e encaminhamento para formação profissional.
              </p>
            </div>
            
            <div className="bg-gray-900 text-white p-10 rounded-[40px] relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange opacity-20 blur-3xl" />
              <div className="flex items-center space-x-4 mb-6">
                <Shield className="text-brand-orange" size={32} />
                <h2 className="text-3xl font-bold">Diferencial Estratégico</h2>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-brand-orange">Rede de Liderança Comunitária – “Elas Transformam”</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                O projeto distingue-se por integrar uma estrutura de acompanhamento, formação prática, 
                clubes de liderança escolar e produção de relatórios de impacto social, alinhados à missão da ADEJA.
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-4 mb-8">
              <Lightbulb className="text-brand-orange" size={32} />
              <h2 className="text-3xl font-bold text-gray-900">Objetivos Específicos</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {objectives.map((obj, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center space-x-4 p-5 rounded-2xl bg-white border border-gray-100 hover:border-brand-orange/30 hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-brand-orange font-bold shrink-0 group-hover:bg-brand-orange group-hover:text-white transition-colors">
                    {i + 1}
                  </div>
                  <span className="text-gray-700 font-medium">{obj}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <section className="bg-brand-orange rounded-[50px] p-12 md:p-20 text-white text-center">
          <Heart size={64} className="mx-auto mb-8 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Impacto Esperado</h2>
          <p className="text-xl md:text-2xl font-light max-w-4xl mx-auto leading-relaxed">
            "Redução do absentismo escolar, aumento da autoestima, maior consciência sobre saúde feminina e formação de futuras líderes."
          </p>
        </section>
      </div>
    </div>
  );
}
