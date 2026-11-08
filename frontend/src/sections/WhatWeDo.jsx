/**
 * WhatWeDo — Seção "O que fazemos" da Seeds Tecnologia.
 *
 * Apresenta as três frentes de trabalho (automações, sites/sistemas, eventos)
 * e uma linha do tempo do processo de trabalho em 5 etapas.
 */
import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

/** As três frentes de trabalho da Seeds */
const FRENTES = [
  {
    titulo: 'Automações',
    descricao:
      'Automatizamos processos para sua empresa ganhar tempo e eficiência. Chatbots, integrações, scripts e fluxos automatizados sob medida.',
    icone: (
      // Ícone de engrenagem/robô
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    titulo: 'Sites e Sistemas',
    descricao:
      'Desenvolvemos sites institucionais, landing pages, sistemas web e aplicações sob medida com tecnologias modernas e foco na experiência do usuário.',
    icone: (
      // Ícone de código/tela
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    titulo: 'Eventos',
    descricao:
      'Organizamos e apoiamos eventos de tecnologia, hackathons, workshops e meetups para a comunidade acadêmica e profissional.',
    icone: (
      // Ícone de calendário
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <circle cx="12" cy="15" r="2" />
      </svg>
    ),
  },
];

/** Etapas do processo de trabalho */
const ETAPAS = [
  {
    numero: 1,
    titulo: 'Primeiro contato',
    descricao: 'Você nos conta sua ideia e entendemos suas necessidades.',
  },
  {
    numero: 2,
    titulo: 'Proposta e escopo',
    descricao: 'Definimos juntos o escopo, prazos e investimento do projeto.',
  },
  {
    numero: 3,
    titulo: 'Desenvolvimento',
    descricao: 'Nossa equipe constrói a solução com acompanhamento constante.',
  },
  {
    numero: 4,
    titulo: 'Testes e ajustes',
    descricao: 'Validamos tudo com você e fazemos os ajustes necessários.',
  },
  {
    numero: 5,
    titulo: 'Entrega e suporte',
    descricao: 'Entregamos o projeto finalizado com documentação e suporte inicial.',
  },
];

export default function WhatWeDo() {
  return (
    <section id="o-que-fazemos" className="py-20 md:py-28 bg-[#1a2d38]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título da seção */}
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <h2 className="font-fontSatoshi font-bold text-3xl md:text-4xl lg:text-5xl text-white">
              O que <span className="text-seeds-orange">fazemos</span>
            </h2>
            <div className="w-16 h-1 bg-seeds-orange mt-4 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Cards das frentes de trabalho */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20">
          {FRENTES.map((frente, i) => (
            <ScrollReveal key={frente.titulo} delay={i * 150}>
              <div className="bg-seeds-dark/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:p-8 hover:border-seeds-green/30 transition-all duration-300 group h-full">
                {/* Ícone */}
                <div className="w-14 h-14 bg-seeds-green/20 rounded-xl flex items-center justify-center text-seeds-orange mb-5 group-hover:bg-seeds-green/30 transition-colors">
                  {frente.icone}
                </div>
                {/* Título do card */}
                <h3 className="font-fontSatoshi font-semibold text-xl text-white mb-3">
                  {frente.titulo}
                </h3>
                {/* Descrição */}
                <p className="font-fontSwitzer text-gray-400 leading-relaxed">
                  {frente.descricao}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Linha do tempo do processo */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h3 className="font-fontSatoshi font-semibold text-2xl md:text-3xl text-white">
              Nosso processo
            </h3>
            <p className="font-fontSwitzer text-gray-400 mt-2">
              Do primeiro papo à entrega, em 5 etapas simples.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Linha conectora (visível apenas no desktop) */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-seeds-green/20" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {ETAPAS.map((etapa, i) => (
              <ScrollReveal key={etapa.numero} delay={i * 100}>
                <div className="relative text-center md:text-center">
                  {/* Número/círculo */}
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-seeds-dark border-2 border-seeds-green flex items-center justify-center relative z-10">
                      <span className="font-fontSatoshi font-bold text-lg text-seeds-orange">
                        {etapa.numero}
                      </span>
                    </div>
                  </div>
                  {/* Título da etapa */}
                  <h4 className="font-fontSatoshi font-semibold text-white text-sm md:text-base mb-2">
                    {etapa.titulo}
                  </h4>
                  {/* Descrição da etapa */}
                  <p className="font-fontSwitzer text-gray-400 text-sm leading-relaxed">
                    {etapa.descricao}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

