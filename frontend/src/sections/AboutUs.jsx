/**
 * AboutUs — Seção "Quem somos" da Seeds Tecnologia.
 *
 * Apresenta a EJ, os quatro cursos e o vínculo com o Oxygeni Hub.
 */
import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import SmartImage from '../components/SmartImage';

/** Os quatro cursos atendidos pela Seeds */
const CURSOS = [
  'Engenharia de Computação',
  'Engenharia de Software',
  'Análise e Desenvolvimento de Sistemas',
  'Sistemas de Informação',
];

export default function AboutUs() {
  return (
    <section id="quem-somos" className="py-20 md:py-28 bg-seeds-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título da seção */}
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <h2 className="font-fontSatoshi font-bold text-3xl md:text-4xl lg:text-5xl text-white">
              Quem <span className="text-seeds-orange">somos</span>
            </h2>
            <div className="w-16 h-1 bg-seeds-orange mt-4 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Layout: texto + foto */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Coluna de texto */}
          <div className="space-y-6">
            <ScrollReveal delay={100}>
              <p className="font-fontSwitzer text-gray-300 text-lg leading-relaxed">
                A <strong className="text-white">Seeds Tecnologia</strong> é a Empresa Júnior
                dos cursos de Engenharia de Computação, Engenharia de Software, Análise e
                Desenvolvimento de Sistemas e Sistemas de Informação da{' '}
                <strong className="text-white">Universidade Ceuma</strong>.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="font-fontSwitzer text-gray-300 text-lg leading-relaxed">
                Somos a <strong className="text-white">software house do Oxygeni Hub</strong>,
                o hub de inovação da Ceuma, transformando ideias em soluções tecnológicas reais.
                Nossos membros são estudantes que desenvolvem projetos com responsabilidade
                profissional, ganhando experiência prática no mercado de tecnologia.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="font-fontSwitzer text-gray-400 text-lg leading-relaxed italic">
                "Acreditamos que cada projeto é uma semente: com o cultivo certo, ele se torna
                algo que transforma negócios e carreiras."
              </p>
            </ScrollReveal>

            {/* Badges dos cursos */}
            <ScrollReveal delay={400}>
              <div className="flex flex-wrap gap-2 pt-2">
                {CURSOS.map((curso) => (
                  <span
                    key={curso}
                    className="bg-seeds-green/20 border border-seeds-green/30 text-gray-300 text-sm px-3 py-1.5 rounded-full font-fontSwitzer"
                  >
                    {curso}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Coluna da foto */}
          <ScrollReveal delay={200}>
            <SmartImage
              slotId="equipe-completa"
              className="w-full h-auto rounded-2xl object-cover shadow-2xl"
              containerClassName="rounded-2xl shadow-2xl"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

