// ==========================================================================
// Configuração de contatos da Seeds Tecnologia
// Centraliza todos os canais de contato usados no site
// ==========================================================================

// Número do WhatsApp obtido das variáveis de ambiente ou valor padrão
const whatsappNumero = import.meta.env.VITE_WHATSAPP_NUMBER || '5598999999999'

/**
 * Objeto de configuração com todos os contatos da empresa
 */
const contatos = {
  // Número do WhatsApp (com código do país, sem +)
  whatsapp: whatsappNumero,

  /**
   * Gera a URL de contato do WhatsApp com mensagem pré-preenchida
   * @param {string} mensagem - Texto da mensagem a ser enviada
   * @returns {string} URL completa do wa.me
   */
  whatsappUrl: (mensagem = '') => {
    const mensagemCodificada = encodeURIComponent(mensagem)
    return `https://wa.me/${whatsappNumero}${mensagem ? `?text=${mensagemCodificada}` : ''}`
  },

  // E-mail institucional da Seeds
  // TODO: confirmar e-mail oficial com a diretoria
  email: 'contato@seedstecnologia.com.br',

  // Perfil do Instagram (com @)
  instagram: '@seedstecnologia',

  // URL direta para o perfil do Instagram
  instagramUrl: 'https://instagram.com/seedstecnologia',
}

export default contatos
