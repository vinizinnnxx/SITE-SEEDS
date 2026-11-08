/**
 * Chatbot — Assistente virtual baseado em regras da Seeds Tecnologia.
 *
 * Chatbot simples que funciona com botões de opção (sem IA externa).
 * Demonstra na prática o serviço de automação da Seeds.
 * NÃO usa chaves de API nem serviços externos de IA.
 */
import React, { useState, useRef, useEffect } from 'react';
import contacts from '../config/contacts';
import { getEventos } from '../services/api';

/**
 * Componente principal do chatbot.
 * Exibe um botão flutuante no canto inferior direito que abre um painel de chat.
 */
export default function Chatbot() {
  // Controla se o painel está aberto
  const [aberto, setAberto] = useState(false);
  // Histórico de mensagens no chat
  const [mensagens, setMensagens] = useState([
    {
      tipo: 'bot',
      texto: 'Olá! 👋 Sou o assistente virtual da Seeds. Como posso ajudar?',
    },
  ]);
  // Controla se estamos mostrando as opções
  const [mostrarOpcoes, setMostrarOpcoes] = useState(true);
  // Controla carregamento
  const [carregando, setCarregando] = useState(false);

  // Referência para scroll automático
  const mensagensRef = useRef(null);

  // Scroll automático para a última mensagem
  useEffect(() => {
    if (mensagensRef.current) {
      mensagensRef.current.scrollTop = mensagensRef.current.scrollHeight;
    }
  }, [mensagens, mostrarOpcoes]);

  /** Opções do chatbot */
  const opcoes = [
    { id: 'servicos', texto: '💼 O que a Seeds faz?' },
    { id: 'orcamento', texto: '💰 Quero um orçamento' },
    { id: 'entrar', texto: '🎓 Quero entrar na EJ' },
    { id: 'eventos', texto: '📅 Próximos eventos' },
  ];

  /** Processa a opção selecionada pelo usuário */
  const handleOpcao = async (opcao) => {
    // Adiciona a mensagem do usuário
    setMensagens((prev) => [...prev, { tipo: 'usuario', texto: opcao.texto }]);
    setMostrarOpcoes(false);
    setCarregando(true);

    // Pequeno delay para parecer natural
    await new Promise((r) => setTimeout(r, 600));

    switch (opcao.id) {
      case 'servicos':
        setMensagens((prev) => [
          ...prev,
          {
            tipo: 'bot',
            texto: 'A Seeds trabalha em três frentes principais:\n\n🤖 Automações — Chatbots, integrações e fluxos automatizados.\n\n💻 Sites e Sistemas — Sites institucionais, landing pages e sistemas web sob medida.\n\n🎉 Eventos — Workshops, hackathons e eventos de tecnologia.\n\nComo mais posso ajudar?',
          },
        ]);
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      case 'orcamento':
        setMensagens((prev) => [
          ...prev,
          {
            tipo: 'bot',
            texto: 'Ótimo! Vou te conectar com a Beatriz no WhatsApp para conversarmos sobre seu projeto! 🚀',
            acao: {
              tipo: 'link',
              url: contacts.whatsappUrl('Olá! Vim pelo chatbot do site da Seeds e gostaria de um orçamento.'),
              label: '📱 Abrir WhatsApp',
            },
          },
        ]);
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      case 'entrar':
        setMensagens((prev) => [
          ...prev,
          {
            tipo: 'bot',
            texto: 'Que legal que você quer fazer parte! 🎉 Preencha nosso formulário de interesse e entraremos em contato!',
            acao: {
              tipo: 'scroll',
              destino: 'faca-parte',
              label: '📝 Ir para formulário',
            },
          },
        ]);
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      case 'eventos':
        try {
          const eventos = await getEventos('proximos');
          if (eventos && eventos.length > 0) {
            const listaEventos = eventos
              .map((e) => `📌 ${e.nome} — ${new Date(e.data).toLocaleDateString('pt-BR')}${e.local ? ` (${e.local})` : ''}`)
              .join('\n');
            setMensagens((prev) => [
              ...prev,
              {
                tipo: 'bot',
                texto: `Aqui estão os próximos eventos:\n\n${listaEventos}\n\nPara mais detalhes, confira a seção de eventos do site!`,
                acao: {
                  tipo: 'scroll',
                  destino: 'eventos',
                  label: '📅 Ver todos os eventos',
                },
              },
            ]);
          } else {
            setMensagens((prev) => [
              ...prev,
              {
                tipo: 'bot',
                texto: 'No momento não temos eventos próximos agendados. Fique de olho no nosso Instagram para novidades! 👀',
                acao: {
                  tipo: 'link',
                  url: contacts.instagramUrl,
                  label: '📸 Ver Instagram',
                },
              },
            ]);
          }
        } catch {
          setMensagens((prev) => [
            ...prev,
            {
              tipo: 'bot',
              texto: 'Não consegui carregar os eventos agora. Confira nosso Instagram @seedstecnologia ou fale conosco pelo WhatsApp!',
              acao: {
                tipo: 'link',
                url: contacts.whatsappUrl('Olá! Gostaria de saber sobre os próximos eventos da Seeds.'),
                label: '📱 Falar no WhatsApp',
              },
            },
          ]);
        }
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      default:
        setCarregando(false);
        setMostrarOpcoes(true);
    }
  };

  /** Executa a ação de um botão de mensagem */
  const handleAcao = (acao) => {
    if (acao.tipo === 'link') {
      window.open(acao.url, '_blank', 'noopener,noreferrer');
    } else if (acao.tipo === 'scroll') {
      const el = document.getElementById(acao.destino);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setAberto(false);
      }
    }
  };

  return (
    <>
      {/* Botão flutuante para abrir o chatbot */}
      <button
        onClick={() => setAberto(!aberto)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-seeds-orange hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center ${
          aberto ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
        aria-label="Abrir assistente virtual"
      >
        {/* Ícone de chat */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      {/* Painel do chatbot */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[350px] max-h-[500px] bg-seeds-dark border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          aberto
            ? 'scale-100 opacity-100 pointer-events-auto'
            : 'scale-0 opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-label="Assistente virtual da Seeds"
      >
        {/* Cabeçalho */}
        <div className="bg-seeds-green px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-lg">🌱</span>
            <span className="font-fontSatoshi font-semibold text-white text-sm">
              Assistente Seeds
            </span>
          </div>
          <button
            onClick={() => setAberto(false)}
            className="text-white/70 hover:text-white transition-colors p-1"
            aria-label="Fechar assistente"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Área de mensagens */}
        <div
          ref={mensagensRef}
          className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[350px]"
        >
          {mensagens.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.tipo === 'usuario' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-3 py-2 rounded-xl text-sm whitespace-pre-line ${
                  msg.tipo === 'usuario'
                    ? 'bg-seeds-orange text-white rounded-br-sm'
                    : 'bg-white/10 text-gray-200 rounded-bl-sm'
                }`}
              >
                {msg.texto}
                {/* Botão de ação, se houver */}
                {msg.acao && (
                  <button
                    onClick={() => handleAcao(msg.acao)}
                    className="mt-2 block w-full text-center bg-seeds-orange/20 hover:bg-seeds-orange/30 text-seeds-orange font-medium text-xs py-2 rounded-lg transition-colors"
                  >
                    {msg.acao.label}
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Indicador de digitação */}
          {carregando && (
            <div className="flex justify-start">
              <div className="bg-white/10 px-4 py-3 rounded-xl rounded-bl-sm flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          {/* Botões de opção */}
          {mostrarOpcoes && !carregando && (
            <div className="flex flex-col gap-2 pt-1">
              {opcoes.map((opcao) => (
                <button
                  key={opcao.id}
                  onClick={() => handleOpcao(opcao)}
                  className="w-full text-left px-3 py-2.5 bg-white/5 hover:bg-seeds-green/30 border border-white/10 hover:border-seeds-green rounded-xl text-sm text-gray-200 hover:text-white transition-all"
                >
                  {opcao.texto}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

