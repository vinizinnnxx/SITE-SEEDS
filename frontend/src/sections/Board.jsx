/**
 * Board — Seção "Nossa diretoria 2026–2027" da Seeds Tecnologia.
 *
 * Exibe os membros da diretoria com foto, nome e cargo.
 *
 * TODO: Substituir pelos nomes reais da diretoria 2026–2027.
 */
import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import SmartImage from '../components/SmartImage';

/** Membros da diretoria — NOMES PROVISÓRIOS */
// TODO: Substituir pelos nomes reais da diretoria 2026–2027
const DIRETORIA = [
  { slotId: 'diretoria-presidente', nome: 'Nome do(a) Presidente', cargo: 'Presidente' },
  { slotId: 'diretoria-vice', nome: 'Nome do(a) Vice-Presidente', cargo: 'Vice-Presidente' },
  { slotId: 'diretoria-financeiro', nome: 'Nome do(a) Diretor(a)', cargo: 'Diretor(a) Financeiro(a)' },
  { slotId: 'diretoria-marketing', nome: 'Nome do(a) Diretor(a)', cargo: 'Diretor(a) de Marketing' },
  { slotId: 'diretoria-solucoes', nome: 'Nome do(a) Diretor(a)', cargo: 'Diretor(a) de Soluções Técnicas' },
  { slotId: 'diretoria-secretaria', nome: 'Nome do(a) Secretário(a)', cargo: 'Secretário(a)' },
  { slotId: 'diretoria-tesouraria', nome: 'Nome do(a) Tesoureiro(a)', cargo: 'Tesoureiro(a)' },
];

export default function Board() {
  return (
    <section id="diretoria" className="py-20 md:py-28 bg-[#1a2d38]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título da seção */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-fontSatoshi font-bold text-3xl md:text-4xl lg:text-5xl text-white">
              Nossa diretoria{' '}
              <span className="text-seeds-orange">2026–2027</span>
            </h2>
            <div className="w-16 h-1 bg-seeds-orange mt-4 rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        {/* Grid de membros */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
          {DIRETORIA.map((membro, i) => (
            <ScrollReveal key={membro.slotId} delay={i * 100}>
              <div className="group text-center">
                {/* Foto circular */}
                <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40 mb-4">
                  <SmartImage
                    slotId={membro.slotId}
                    className="w-full h-full rounded-full object-cover border-2 border-seeds-green/30 group-hover:border-seeds-orange/50 transition-all duration-300 group-hover:scale-105"
                    containerClassName="rounded-full"
                  />
                </div>

                {/* Nome */}
                <h3 className="font-fontSatoshi font-semibold text-white text-sm md:text-base">
                  {membro.nome}
                </h3>

                {/* Cargo */}
                <p className="font-fontSwitzer text-seeds-orange text-xs md:text-sm mt-1">
                  {membro.cargo}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

