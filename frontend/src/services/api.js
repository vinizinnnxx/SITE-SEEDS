/**
 * api.js — Camada de serviço da Seeds Tecnologia.
 *
 * Abstrai as chamadas à API do backend. Quando a API está indisponível
 * ou retorna erro, utiliza dados simulados como fallback (exceto para
 * operações que precisam gravar dados, como enviarInteresse).
 *
 * Na Fase 2, esta camada será conectada ao backend Spring Boot real.
 */

/** URL base da API, definida no .env */
const API_URL = import.meta.env.VITE_API_URL || '';

/** Verifica se a API está configurada */
const apiConfigurada = () => Boolean(API_URL);

// ============================================
// DADOS SIMULADOS (para desenvolvimento sem backend)
// ============================================

/**
 * Eventos de exemplo para desenvolvimento.
 * Nota: Substituir pelos eventos reais quando o backend estiver pronto.
 */
const eventosSimulados = {
  proximos: [
    {
      id: 1,
      nome: 'Workshop de React',
      data: '2026-12-15',
      descricao: 'Aprenda os fundamentos de React com projetos práticos.',
      local: 'Oxygeni Hub — Universidade Ceuma',
      tipo: 'proximos',
    },
    {
      id: 2,
      nome: 'Hackathon Seeds 2027',
      data: '2027-03-20',
      descricao: 'Maratona de programação com premiação para as melhores soluções.',
      local: 'Universidade Ceuma — Campus Renascença',
      tipo: 'proximos',
    },
  ],
  passados: [
    {
      id: 3,
      nome: 'OxyCamp 2026',
      data: '2026-09-10',
      descricao: 'Imersão tecnológica e inovação com palestras e oficinas.',
      local: 'Oxygeni Hub — Universidade Ceuma',
      tipo: 'passados',
    },
    {
      id: 4,
      nome: 'CEON 2026',
      data: '2026-08-05',
      descricao: 'Competição nacional de Empresas Juniores. A Seeds conquistou o 1º lugar!',
      local: 'São Paulo — SP',
      tipo: 'passados',
    },
  ],
};

// ============================================
// FUNÇÕES EXPORTADAS
// ============================================

/**
 * Busca a lista de eventos por tipo (próximos ou passados).
 * Se a API falhar ou não estiver configurada, retorna dados simulados.
 *
 * @param {'proximos'|'passados'} tipo - Tipo de eventos a buscar
 * @returns {Promise<Array>} Lista de eventos
 */
export async function getEventos(tipo = 'proximos') {
  // Tenta buscar da API se estiver configurada
  if (apiConfigurada()) {
    try {
      const response = await fetch(`${API_URL}/api/eventos?tipo=${tipo}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (erro) {
      console.warn('[Seeds API] Falha ao buscar eventos, usando dados simulados:', erro.message);
    }
  }

  // Fallback para dados simulados
  return eventosSimulados[tipo] || [];
}

/**
 * Envia formulário de interesse para a API.
 * Esta função NÃO tem fallback — precisa da API para gravar os dados.
 * Se falhar, lança um erro que o componente deve tratar.
 *
 * @param {Object} dados - Dados do formulário
 * @param {string} dados.nome - Nome completo
 * @param {string} dados.email - E-mail
 * @param {string} [dados.whatsapp] - WhatsApp (opcional)
 * @param {string} dados.curso - Curso selecionado
 * @param {string} [dados.mensagem] - Mensagem (opcional)
 * @param {boolean} dados.consentimento - Aceite LGPD
 * @returns {Promise<Object>} Resposta da API
 * @throws {Error} Se a API não estiver disponível ou retornar erro
 */
export async function enviarInteresse(dados) {
  if (!apiConfigurada()) {
    throw new Error('API não configurada. Entre em contato pelo WhatsApp.');
  }

  try {
    const response = await fetch(`${API_URL}/api/interesses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      const erro = await response.json().catch(() => ({}));
      throw new Error(erro.mensagem || 'Erro ao enviar formulário.');
    }

    return await response.json();
  } catch (erro) {
    // Re-lança o erro para o componente tratar
    throw new Error(
      erro.message || 'Não foi possível enviar o formulário. Tente novamente ou fale conosco pelo WhatsApp.'
    );
  }
}

/**
 * Busca as opções do chatbot.
 * Retorna dados simulados se a API não estiver disponível.
 *
 * @returns {Promise<Array>} Lista de opções do chatbot
 */
export async function getChatbotOpcoes() {
  if (apiConfigurada()) {
    try {
      const response = await fetch(`${API_URL}/api/chatbot/opcoes`);
      if (response.ok) {
        return await response.json();
      }
    } catch (erro) {
      console.warn('[Seeds API] Falha ao buscar opções do chatbot:', erro.message);
    }
  }

  // Fallback para opções simuladas
  return [
    { id: 'servicos', texto: 'O que a Seeds faz?' },
    { id: 'orcamento', texto: 'Quero um orçamento' },
    { id: 'entrar', texto: 'Quero entrar na EJ' },
    { id: 'eventos', texto: 'Próximos eventos' },
  ];
}

/**
 * Envia uma mensagem/opção ao chatbot e recebe a resposta.
 * Retorna dados simulados se a API não estiver disponível.
 *
 * @param {string} opcaoId - ID da opção selecionada
 * @returns {Promise<Object>} Resposta do chatbot
 */
export async function getChatbotResposta(opcaoId) {
  if (apiConfigurada()) {
    try {
      const response = await fetch(`${API_URL}/api/chatbot/mensagem`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ opcaoId }),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (erro) {
      console.warn('[Seeds API] Falha ao enviar mensagem ao chatbot:', erro.message);
    }
  }

  // Fallback: respostas simuladas
  const respostas = {
    servicos: {
      mensagem:
        'A Seeds trabalha em três frentes:\n\n🤖 Automações\n💻 Sites e Sistemas\n🎉 Eventos',
    },
    orcamento: {
      mensagem: 'Ótimo! Fale com a gente pelo WhatsApp! 🚀',
    },
    entrar: {
      mensagem: 'Preencha o formulário de interesse! 🎉',
    },
    eventos: {
      mensagem: 'Confira a seção de eventos do site! 📅',
    },
  };

  return respostas[opcaoId] || { mensagem: 'Desculpe, não entendi. Tente novamente!' };
}

