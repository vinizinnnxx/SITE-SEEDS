/**
 * Events — Seção "Eventos" da Seeds Tecnologia.
 *
 * Exibe próximos eventos e eventos passados em abas,
 * com dados vindos da camada de serviço (API ou simulados).
 */
import React, { useState, useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { getEventos } from '../services/api';

export default function Events() {
  // Aba selecionada: 'proximos' ou 'passados'
  const [aba, setAba] = useState('proximos');
  // Lista de eventos carregados
  const [eventos, setEventos] = useState([]);
  // Estado de carregamento
  const [carregando, setCarregando] = useState(true);
  // Mensagem de erro, se houver
  const [erro, setErro] = useState(null);

  /** Carrega os eventos quando a aba muda */
  useEffect(() => {
    const carregar = async () => {
      setCarregando(true);
      setErro(null);
      try {
        const dados = await getEventos(aba);
        setEventos(dados);
      } catch (e) {
        setErro('Não foi possível carregar os eventos. Confira nosso Instagram @seedstecnologia para ficar por dentro!');
        setEventos([]);
      } finally {
        setCarregando(false);
      }
    };
    carregar();
  }, [aba]);

  /** Formata a data para exibição */
  const formatarData = (dataStr) => {
    try {
      return new Date(dataStr + 'T00:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return dataStr;
    }
  };

  return (
    <section id="eventos" className="py-20 md:py-28 bg-seeds-dark">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título da seção */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-fontSatoshi font-bold text-3xl md:text-4xl lg:text-5xl text-white">
              <span className="text-seeds-orange">Eventos</span>
            </h2>
            <div className="w-16 h-1 bg-seeds-orange mt-4 rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        {/* Abas */}
        <ScrollReveal>
          <div className="flex justify-center gap-4 mb-10">
            <button
              onClick={() => setAba('proximos')}
              className={`font-fontSatoshi font-medium px-6 py-2.5 rounded-xl text-sm transition-all ${
                aba === 'proximos'
                  ? 'bg-seeds-orange text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              Próximos eventos
            </button>
            <button
              onClick={() => setAba('passados')}
              className={`font-fontSatoshi font-medium px-6 py-2.5 rounded-xl text-sm transition-all ${
                aba === 'passados'
                  ? 'bg-seeds-orange text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              Eventos passados
            </button>
          </div>
        </ScrollReveal>

        {/* Conteúdo */}
        <div className="min-h-[200px]">
          {/* Estado: carregando */}
          {carregando && (
            <div className="space-y-4">
              {[1, 2].map((n) => (
                <div key={n} className="bg-white/5 rounded-2xl p-6 animate-pulse">
                  <div className="h-5 bg-white/10 rounded w-1/3 mb-3" />
                  <div className="h-4 bg-white/5 rounded w-2/3 mb-2" />
                  <div className="h-4 bg-white/5 rounded w-1/2" />
                </div>
              ))}
            </div>
          )}

          {/* Estado: erro */}
          {!carregando && erro && (
            <div className="text-center py-12">
              <p className="text-gray-400 font-fontSwitzer text-lg mb-4">{erro}</p>
              <a
                href="https://instagram.com/seedstecnologia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-seeds-orange hover:text-orange-400 transition-colors"
              >
                📸 Seguir no Instagram
              </a>
            </div>
          )}

          {/* Estado: vazio */}
          {!carregando && !erro && eventos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 font-fontSwitzer text-lg">
                {aba === 'proximos'
                  ? 'Nenhum evento próximo agendado. Fique de olho nas nossas redes sociais!'
                  : 'Nenhum evento passado registrado ainda.'}
              </p>
            </div>
          )}

          {/* Estado: com dados */}
          {!carregando && !erro && eventos.length > 0 && (
            <div className="space-y-4">
              {eventos.map((evento, i) => (
                <ScrollReveal key={evento.id} delay={i * 100}>
                  <div className="bg-white/5 border border-white/5 hover:border-seeds-green/20 rounded-2xl p-6 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex-1">
                        {/* Nome do evento */}
                        <h3 className="font-fontSatoshi font-semibold text-lg text-white mb-1">
                          {evento.nome}
                        </h3>
                        {/* Descrição */}
                        <p className="font-fontSwitzer text-gray-400 text-sm mb-2">
                          {evento.descricao}
                        </p>
                        {/* Local */}
                        {evento.local && (
                          <p className="font-fontSwitzer text-gray-500 text-xs flex items-center gap-1">
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            {evento.local}
                          </p>
                        )}
                      </div>
                      {/* Data */}
                      <div className="flex-shrink-0">
                        <span className="inline-block bg-seeds-green/20 text-gray-300 text-xs font-medium px-3 py-1.5 rounded-full">
                          📅 {formatarData(evento.data)}
                        </span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

