// ==========================================================================
// Configuração centralizada de imagens do site Seeds Tecnologia
// 
// Cada slot representa uma imagem que será usada no site.
// Enquanto as fotos reais não são fornecidas, usamos imagens provisórias
// do Picsum Photos para manter o layout visual durante o desenvolvimento.
// ==========================================================================

/**
 * Lista de todos os slots de imagem do site
 * 
 * Cada slot contém:
 * - id: identificador único do slot
 * - secao: seção do site onde a imagem será usada
 * - descricao: descrição da foto que deve ser tirada/fornecida
 * - proporcao: proporção da imagem (ex: 16:9, 1:1)
 * - largura: largura recomendada em pixels
 * - altura: altura recomendada em pixels
 * - caminhoFinal: caminho onde a imagem definitiva será salva
 * - urlProvisoria: URL do Picsum Photos usada durante o desenvolvimento
 */
const imagensSlots = [
  // --------------------------------------------------------------------------
  // Seção "Quem Somos"
  // --------------------------------------------------------------------------
  {
    id: 'equipe-completa',
    secao: 'Quem somos',
    descricao: 'Foto de toda a equipe Seeds',
    proporcao: '16:9',
    largura: 1200,
    altura: 675,
    caminhoFinal: '/images/equipe/equipe-completa.jpg',
    urlProvisoria: 'https://picsum.photos/seed/equipe-completa/1200/675',
  },

  // --------------------------------------------------------------------------
  // Seção "Portfólio" - Projetos realizados pela Seeds
  // --------------------------------------------------------------------------
  {
    id: 'portfolio-incode',
    secao: 'Portfólio',
    descricao: 'Gateway da Incode',
    proporcao: '16:9',
    largura: 800,
    altura: 450,
    caminhoFinal: '/images/portfolio/incode.jpg',
    urlProvisoria: 'https://picsum.photos/seed/portfolio-incode/800/450',
  },
  {
    id: 'portfolio-oxycamp',
    secao: 'Portfólio',
    descricao: 'Evento OxyCamp',
    proporcao: '16:9',
    largura: 800,
    altura: 450,
    caminhoFinal: '/images/portfolio/oxycamp.jpg',
    urlProvisoria: 'https://picsum.photos/seed/portfolio-oxycamp/800/450',
  },
  {
    id: 'portfolio-ceon',
    secao: 'Portfólio',
    descricao: 'Vitória no CEON 2026 com troféu',
    proporcao: '16:9',
    largura: 800,
    altura: 450,
    caminhoFinal: '/images/portfolio/ceon.jpg',
    urlProvisoria: 'https://picsum.photos/seed/portfolio-ceon/800/450',
  },

  // --------------------------------------------------------------------------
  // Seção "Diretoria" - Fotos dos membros da diretoria
  // --------------------------------------------------------------------------
  {
    id: 'diretoria-presidente',
    secao: 'Diretoria',
    descricao: 'Foto do(a) Presidente',
    proporcao: '1:1',
    largura: 400,
    altura: 400,
    caminhoFinal: '/images/diretoria/presidente.jpg',
    urlProvisoria: 'https://picsum.photos/seed/diretoria-presidente/400/400',
  },
  {
    id: 'diretoria-vice',
    secao: 'Diretoria',
    descricao: 'Foto do(a) Vice-Presidente',
    proporcao: '1:1',
    largura: 400,
    altura: 400,
    caminhoFinal: '/images/diretoria/vice.jpg',
    urlProvisoria: 'https://picsum.photos/seed/diretoria-vice/400/400',
  },
  {
    id: 'diretoria-financeiro',
    secao: 'Diretoria',
    descricao: 'Foto do(a) Dir. Financeiro',
    proporcao: '1:1',
    largura: 400,
    altura: 400,
    caminhoFinal: '/images/diretoria/financeiro.jpg',
    urlProvisoria: 'https://picsum.photos/seed/diretoria-financeiro/400/400',
  },
  {
    id: 'diretoria-marketing',
    secao: 'Diretoria',
    descricao: 'Foto do(a) Dir. de Marketing',
    proporcao: '1:1',
    largura: 400,
    altura: 400,
    caminhoFinal: '/images/diretoria/marketing.jpg',
    urlProvisoria: 'https://picsum.photos/seed/diretoria-marketing/400/400',
  },
  {
    id: 'diretoria-solucoes',
    secao: 'Diretoria',
    descricao: 'Foto do(a) Dir. de Soluções Técnicas',
    proporcao: '1:1',
    largura: 400,
    altura: 400,
    caminhoFinal: '/images/diretoria/solucoes.jpg',
    urlProvisoria: 'https://picsum.photos/seed/diretoria-solucoes/400/400',
  },
  {
    id: 'diretoria-secretaria',
    secao: 'Diretoria',
    descricao: 'Foto do(a) Secretário(a)',
    proporcao: '1:1',
    largura: 400,
    altura: 400,
    caminhoFinal: '/images/diretoria/secretaria.jpg',
    urlProvisoria: 'https://picsum.photos/seed/diretoria-secretaria/400/400',
  },
  {
    id: 'diretoria-tesouraria',
    secao: 'Diretoria',
    descricao: 'Foto do(a) Tesoureiro(a)',
    proporcao: '1:1',
    largura: 400,
    altura: 400,
    caminhoFinal: '/images/diretoria/tesouraria.jpg',
    urlProvisoria: 'https://picsum.photos/seed/diretoria-tesouraria/400/400',
  },

  // --------------------------------------------------------------------------
  // Meta/SEO - Imagem para compartilhamento em redes sociais
  // --------------------------------------------------------------------------
  {
    id: 'og-image',
    secao: 'Meta/SEO',
    descricao: 'Imagem para compartilhamento em redes sociais',
    proporcao: '1200:630',
    largura: 1200,
    altura: 630,
    caminhoFinal: '/images/og-image.jpg',
    urlProvisoria: 'https://picsum.photos/seed/og-image/1200/630',
  },
]

/**
 * Busca um slot de imagem pelo seu identificador único
 * @param {string} id - Identificador do slot (ex: 'equipe-completa')
 * @returns {object|undefined} O objeto do slot encontrado ou undefined
 */
export const getImageBySlot = (id) => {
  return imagensSlots.find((slot) => slot.id === id)
}

// Exporta o array completo como padrão
export default imagensSlots
