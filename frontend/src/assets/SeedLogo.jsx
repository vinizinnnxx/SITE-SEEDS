/**
 * SeedLogo — Símbolo SVG provisório da Seeds Tecnologia.
 *
 * Renderiza um broto estilizado crescendo de uma semente,
 * usando as cores da identidade visual (verde e laranja).
 *
 * TODO: Substituir pelo logo oficial da Seeds Tecnologia.
 */
import React from 'react';

/**
 * Logo principal da Seeds — broto/semente estilizado.
 * @param {string} className - Classes CSS extras
 * @param {number} width - Largura do SVG (padrão 48)
 * @param {number} height - Altura do SVG (padrão 48)
 */
export function SeedLogo({ className = '', width = 48, height = 48 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo da Seeds Tecnologia"
      role="img"
    >
      {/* Semente (base) */}
      <ellipse cx="50" cy="78" rx="18" ry="12" fill="#075056" />
      {/* Broto principal */}
      <path
        d="M50 75 C50 55, 35 40, 30 25 C30 25, 50 35, 50 55"
        stroke="#075056"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* Folha esquerda */}
      <path
        d="M50 55 C40 45, 25 42, 22 30 C22 30, 38 35, 50 55"
        fill="#075056"
        opacity="0.9"
      />
      {/* Folha direita */}
      <path
        d="M50 45 C55 38, 65 32, 72 22 C72 22, 60 35, 50 45"
        fill="#FF5B04"
        opacity="0.85"
      />
      {/* Caule central */}
      <line
        x1="50" y1="75" x2="50" y2="40"
        stroke="#075056"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Pequeno brilho na semente */}
      <ellipse cx="44" cy="76" rx="4" ry="2.5" fill="#0a6b72" opacity="0.5" />
    </svg>
  );
}

/**
 * Versão do logo para usar como textura/padrão de fundo.
 * Renderiza o SVG repetido com opacidade muito baixa.
 * @param {string} className - Classes CSS extras
 */
export function TextureLogo({ className = '' }) {
  // SVG como data URI para usar como background-image
  const svgString = `
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="88" rx="16" ry="10" fill="%23075056" opacity="0.06"/>
      <path d="M60 85 C60 65, 45 50, 40 35 C40 35, 60 45, 60 65" stroke="%23075056" stroke-width="2" fill="none" opacity="0.06"/>
      <path d="M60 65 C50 55, 35 52, 32 40 C32 40, 48 45, 60 65" fill="%23075056" opacity="0.05"/>
      <path d="M60 55 C65 48, 75 42, 82 32 C82 32, 70 45, 60 55" fill="%23FF5B04" opacity="0.04"/>
      <line x1="60" y1="85" x2="60" y2="50" stroke="%23075056" stroke-width="2" opacity="0.05"/>
    </svg>
  `;

  const encodedSvg = `data:image/svg+xml,${svgString.replace(/\n/g, '').replace(/\s+/g, ' ').trim()}`;

  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage: `url("${encodedSvg}")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '120px 120px',
      }}
      aria-hidden="true"
    />
  );
}

export default SeedLogo;

