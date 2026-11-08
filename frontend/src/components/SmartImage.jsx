/**
 * SmartImage — Componente inteligente de imagem da Seeds.
 *
 * Tenta carregar a imagem local (caminhoFinal) e, se não existir,
 * usa a URL provisória do picsum.photos. Em desenvolvimento,
 * mostra um rótulo com o ID do slot sobre a imagem.
 */
import React, { useState } from 'react';
import imageSlots, { getImageBySlot } from '../config/images';

/** Verifica se estamos em modo de mostrar rótulos de slot */
const SHOW_SLOTS = import.meta.env.VITE_SHOW_IMAGE_SLOTS === 'true';

/**
 * Componente de imagem inteligente com fallback.
 * @param {string} slotId - ID do slot de imagem (definido em config/images.js)
 * @param {string} className - Classes CSS extras para a imagem
 * @param {string} containerClassName - Classes CSS extras para o container
 */
export default function SmartImage({ slotId, className = '', containerClassName = '' }) {
  const slot = getImageBySlot(slotId);

  // Se o slot não for encontrado, mostra um placeholder genérico
  if (!slot) {
    return (
      <div className={`relative overflow-hidden bg-seeds-dark-light ${containerClassName}`}>
        <div className="flex items-center justify-center h-full min-h-[200px] text-gray-500">
          <span>Imagem não configurada: {slotId}</span>
        </div>
      </div>
    );
  }

  // Estado para controlar se devemos usar a URL provisória
  const [useFallback, setUseFallback] = useState(false);

  // Tenta o caminho local primeiro, se falhar usa o provisório
  const imageSrc = useFallback ? slot.urlProvisoria : slot.caminhoFinal;

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <img
        src={imageSrc}
        alt={slot.descricao}
        className={className}
        loading="lazy"
        onError={() => {
          // Se a imagem local falhou, troca para a provisória
          if (!useFallback) {
            setUseFallback(true);
          }
        }}
      />

      {/* Rótulo de desenvolvimento: mostra o ID do slot sobre a imagem */}
      {SHOW_SLOTS && (
        <span
          className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-mono z-10"
          title={`Slot: ${slot.id} — ${slot.descricao}`}
        >
          📷 {slot.id}
        </span>
      )}
    </div>
  );
}

