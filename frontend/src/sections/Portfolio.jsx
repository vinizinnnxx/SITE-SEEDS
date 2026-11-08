/**
 * Portfolio — Seção "Portfólio e conquistas" da Seeds Tecnologia.
 *
 * Exibe cartões com projetos e conquistas da EJ.
 */
import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import SmartImage from '../components/SmartImage';

/**
 * Projetos e conquistas da Seeds.
 * TODO: Confirmar detalhes do projeto Incode com a equipe.
 */
const PROJETOS = [
  {
    slotId: 'portfolio-incode',
    titulo: 'Gateway Incode',
    // TODO: Confirmar detalhes do que a Seeds fez no projeto da Incode. Texto atual é neutro e provisório.
    descricao:
      'Participação no desenvolvimento de soluções tecnológicas para o gateway da Incode.',
    destaque: false,
  },
  {
    slotId: 'portfolio-oxycamp',
    titulo: 'OxyCamp',
    descricao:
      'Organização e participação no OxyCamp, evento de imersão tecnológica e inovação promovido pelo Oxygeni Hub.',
    destaque: false,
  },
  {
    slotId: 'portfolio-ceon',
    titulo: 'CEON 2026 🏆',
    descricao:
      'Conquistamos o primeiro lugar no CEON 2026, a maior competição de Empresas Juniores do Brasil, provando a excelência da Seeds no cenário nacional.',
    destaque: true,
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-28 bg-seeds-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título da seção */}
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <h2 className="font-fontSatoshi font-bold text-3xl md:text-4xl lg:text-5xl text-white">
              Portfólio e{' '}
              <span className="text-seeds-orange">conquistas</span>
            </h2>
            <div className="w-16 h-1 bg-seeds-orange mt-4 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Grid de cartões */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PROJETOS.map((projeto, i) => (
            <ScrollReveal key={projeto.slotId} delay={i * 150}>
              <div
                className={`group bg-seeds-dark-light border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full ${
                  projeto.destaque
                    ? 'border-seeds-orange/30 hover:border-seeds-orange/50'
                    : 'border-white/5 hover:border-seeds-green/30'
                }`}
              >
                {/* Foto do projeto */}
                <SmartImage
                  slotId={projeto.slotId}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  containerClassName="overflow-hidden"
                />

                {/* Conteúdo */}
                <div className="p-6">
                  {/* Badge de destaque */}
                  {projeto.destaque && (
                    <span className="inline-block bg-seeds-orange/20 text-seeds-orange text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                      Destaque
                    </span>
                  )}

                  <h3 className="font-fontSatoshi font-semibold text-xl text-white mb-2">
                    {projeto.titulo}
                  </h3>

                  {/* TODO: Confirmar detalhes do que a Seeds fez no projeto da Incode. Texto atual é neutro e provisório. */}
                  <p className="font-fontSwitzer text-gray-400 leading-relaxed text-sm">
                    {projeto.descricao}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

