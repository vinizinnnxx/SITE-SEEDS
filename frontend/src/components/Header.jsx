/**
 * Header — Barra de navegação fixa da Seeds Tecnologia.
 *
 * Contém o logo, links de seção com scroll suave,
 * menu hambúrguer no mobile e botão de WhatsApp.
 */
import React, { useState, useEffect } from 'react';
import { SeedLogo } from '../assets/SeedLogo';
import contacts from '../config/contacts';

/** Links de navegação com seus IDs de seção correspondentes */
const NAV_LINKS = [
  { label: 'Início', id: 'inicio' },
  { label: 'Quem somos', id: 'quem-somos' },
  { label: 'O que fazemos', id: 'o-que-fazemos' },
  { label: 'Portfólio', id: 'portfolio' },
  { label: 'Diretoria', id: 'diretoria' },
  { label: 'Eventos', id: 'eventos' },
  { label: 'Faça parte', id: 'faca-parte' },
  { label: 'Contato', id: 'contato-section' },
];

export default function Header() {
  // Controla se o menu mobile está aberto
  const [menuAberto, setMenuAberto] = useState(false);
  // ID da seção atualmente visível (para destacar no nav)
  const [secaoAtiva, setSecaoAtiva] = useState('inicio');
  // Controla se o header tem fundo sólido (ao rolar)
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Detecta scroll para adicionar fundo ao header
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Observer para detectar qual seção está visível
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSecaoAtiva(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    // Observa todas as seções
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  /** Rola suavemente até a seção desejada */
  const scrollParaSecao = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMenuAberto(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuAberto
          ? 'bg-seeds-dark/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo e nome */}
          <button
            onClick={() => scrollParaSecao('inicio')}
            className="flex items-center gap-2 group"
            aria-label="Ir para o início"
          >
            <SeedLogo width={36} height={36} className="transition-transform group-hover:scale-110" />
            <span className="font-fontSatoshi font-bold text-xl text-white">
              Seeds
            </span>
          </button>

          {/* Links de navegação — desktop */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => scrollParaSecao(id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    secaoAtiva === id
                      ? 'text-seeds-orange'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          {/* Botão CTA — desktop */}
          <a
            href={contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de saber mais.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 bg-seeds-orange hover:bg-orange-600 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
          >
            Fale com a gente
          </a>

          {/* Botão hambúrguer — mobile */}
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="lg:hidden p-2 text-white hover:text-seeds-orange transition-colors"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuAberto ? (
                {/* Ícone X para fechar */}
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </>
              ) : (
                /* Ícone hambúrguer para abrir */
                <>
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Menu mobile — dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            menuAberto ? 'max-h-[500px] pb-4' : 'max-h-0'
          }`}
        >
          <ul className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => scrollParaSecao(id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    secaoAtiva === id
                      ? 'text-seeds-orange bg-white/5'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                </button>
              </li>
            ))}
            {/* CTA no mobile */}
            <li className="mt-2">
              <a
                href={contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de saber mais.')}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-seeds-orange hover:bg-orange-600 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Fale com a gente
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

