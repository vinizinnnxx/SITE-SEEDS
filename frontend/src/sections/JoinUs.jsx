/**
 * JoinUs — Seção "Faça parte" da Seeds Tecnologia.
 *
 * Formulário de interesse para alunos que querem entrar na EJ.
 * Validação completa no front-end, com checkbox LGPD obrigatório.
 */
import React, { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { enviarInteresse } from '../services/api';
import contacts from '../config/contacts';

/** Cursos disponíveis para seleção */
const CURSOS = [
  'Engenharia de Computação',
  'Engenharia de Software',
  'Análise e Desenvolvimento de Sistemas',
  'Sistemas de Informação',
];

/** Estado inicial do formulário */
const FORM_INICIAL = {
  nome: '',
  email: '',
  whatsapp: '',
  curso: '',
  mensagem: '',
  consentimento: false,
};

export default function JoinUs() {
  // Dados do formulário
  const [form, setForm] = useState({ ...FORM_INICIAL });
  // Erros de validação por campo
  const [erros, setErros] = useState({});
  // Estado de envio: 'idle' | 'enviando' | 'sucesso' | 'erro'
  const [status, setStatus] = useState('idle');
  // Mensagem de erro da API
  const [erroApi, setErroApi] = useState('');

  /** Atualiza um campo do formulário */
  const handleChange = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    // Limpa o erro do campo ao editar
    if (erros[campo]) {
      setErros((prev) => ({ ...prev, [campo]: '' }));
    }
  };

  /** Valida todos os campos e retorna os erros encontrados */
  const validar = () => {
    const novosErros = {};

    // Nome: obrigatório, mínimo 3 caracteres
    if (!form.nome.trim()) {
      novosErros.nome = 'Nome é obrigatório.';
    } else if (form.nome.trim().length < 3) {
      novosErros.nome = 'Nome deve ter pelo menos 3 caracteres.';
    }

    // E-mail: obrigatório, formato válido
    if (!form.email.trim()) {
      novosErros.email = 'E-mail é obrigatório.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      novosErros.email = 'Formato de e-mail inválido.';
    }

    // WhatsApp: opcional, mas se preenchido deve ter 10 ou 11 dígitos
    if (form.whatsapp.trim()) {
      const apenasNumeros = form.whatsapp.replace(/\D/g, '');
      if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
        novosErros.whatsapp = 'WhatsApp deve ter 10 ou 11 dígitos.';
      }
    }

    // Curso: obrigatório
    if (!form.curso) {
      novosErros.curso = 'Selecione um curso.';
    }

    // Consentimento LGPD: obrigatório
    if (!form.consentimento) {
      novosErros.consentimento = 'Você precisa concordar com o tratamento de dados.';
    }

    return novosErros;
  };

  /** Envia o formulário */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Valida antes de enviar
    const novosErros = validar();
    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      return;
    }

    setStatus('enviando');
    setErroApi('');

    try {
      await enviarInteresse({
        nome: form.nome.trim(),
        email: form.email.trim(),
        whatsapp: form.whatsapp.replace(/\D/g, '') || null,
        curso: form.curso,
        mensagem: form.mensagem.trim() || null,
        consentimento: form.consentimento,
      });

      setStatus('sucesso');
      setForm({ ...FORM_INICIAL });
      setErros({});
    } catch (erro) {
      setStatus('erro');
      setErroApi(erro.message || 'Erro ao enviar. Tente novamente.');
    }
  };

  return (
    <section id="faca-parte" className="py-20 md:py-28 bg-[#131f27]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título e texto motivacional */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-fontSatoshi font-bold text-3xl md:text-4xl lg:text-5xl text-white">
              Faça parte da{' '}
              <span className="text-seeds-orange">Seeds</span>
            </h2>
            <div className="w-16 h-1 bg-seeds-orange mt-4 rounded-full mx-auto" />
            <p className="font-fontSwitzer text-gray-400 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
              Se você é estudante de Engenharia de Computação, Engenharia de Software,
              ADS ou Sistemas de Informação da Universidade Ceuma, essa é sua chance de
              ganhar experiência real em projetos de tecnologia, crescer profissionalmente
              e fazer parte de uma equipe incrível.
            </p>
          </div>
        </ScrollReveal>

        {/* Formulário */}
        <ScrollReveal delay={200}>
          <form
            onSubmit={handleSubmit}
            className="bg-seeds-dark border border-white/5 rounded-2xl p-6 md:p-10 space-y-6"
            noValidate
          >
            {/* Mensagem de sucesso */}
            {status === 'sucesso' && (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-xl text-sm font-fontSwitzer">
                🎉 Formulário enviado com sucesso! Entraremos em contato em breve.
              </div>
            )}

            {/* Mensagem de erro */}
            {status === 'erro' && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm font-fontSwitzer">
                <p className="mb-2">😕 {erroApi}</p>
                <a
                  href={contacts.whatsappUrl('Olá! Tentei me inscrever pelo site da Seeds, mas tive um problema. Gostaria de me cadastrar.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-seeds-orange hover:text-orange-400 underline"
                >
                  Fale conosco pelo WhatsApp →
                </a>
              </div>
            )}

            {/* Grid de campos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nome */}
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Nome completo <span className="text-seeds-orange">*</span>
                </label>
                <input
                  id="nome"
                  type="text"
                  value={form.nome}
                  onChange={(e) => handleChange('nome', e.target.value)}
                  placeholder="Seu nome completo"
                  className={`w-full bg-seeds-dark-light border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-seeds-orange transition-colors ${
                    erros.nome ? 'border-red-500' : 'border-seeds-green/30 focus:border-seeds-orange'
                  }`}
                  required
                />
                {erros.nome && <p className="text-red-400 text-xs mt-1">{erros.nome}</p>}
              </div>

              {/* E-mail */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
                  E-mail <span className="text-seeds-orange">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="seu@email.com"
                  className={`w-full bg-seeds-dark-light border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-seeds-orange transition-colors ${
                    erros.email ? 'border-red-500' : 'border-seeds-green/30 focus:border-seeds-orange'
                  }`}
                  required
                />
                {erros.email && <p className="text-red-400 text-xs mt-1">{erros.email}</p>}
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-300 mb-1.5">
                  WhatsApp <span className="text-gray-500">(opcional)</span>
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  value={form.whatsapp}
                  onChange={(e) => handleChange('whatsapp', e.target.value)}
                  placeholder="(99) 99999-9999"
                  className={`w-full bg-seeds-dark-light border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-seeds-orange transition-colors ${
                    erros.whatsapp ? 'border-red-500' : 'border-seeds-green/30 focus:border-seeds-orange'
                  }`}
                />
                {erros.whatsapp && <p className="text-red-400 text-xs mt-1">{erros.whatsapp}</p>}
              </div>

              {/* Curso */}
              <div>
                <label htmlFor="curso" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Curso <span className="text-seeds-orange">*</span>
                </label>
                <select
                  id="curso"
                  value={form.curso}
                  onChange={(e) => handleChange('curso', e.target.value)}
                  className={`w-full bg-seeds-dark-light border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-seeds-orange transition-colors appearance-none ${
                    erros.curso ? 'border-red-500' : 'border-seeds-green/30 focus:border-seeds-orange'
                  } ${!form.curso ? 'text-gray-500' : ''}`}
                  required
                >
                  <option value="" disabled>Selecione seu curso</option>
                  {CURSOS.map((curso) => (
                    <option key={curso} value={curso}>{curso}</option>
                  ))}
                </select>
                {erros.curso && <p className="text-red-400 text-xs mt-1">{erros.curso}</p>}
              </div>
            </div>

            {/* Mensagem */}
            <div>
              <label htmlFor="mensagem" className="block text-sm font-medium text-gray-300 mb-1.5">
                Mensagem <span className="text-gray-500">(opcional)</span>
              </label>
              <textarea
                id="mensagem"
                value={form.mensagem}
                onChange={(e) => handleChange('mensagem', e.target.value)}
                placeholder="Conte um pouco sobre você e por que quer entrar na Seeds..."
                rows={4}
                className="w-full bg-seeds-dark-light border border-seeds-green/30 focus:border-seeds-orange rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-seeds-orange transition-colors resize-none"
              />
            </div>

            {/* Checkbox LGPD */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={form.consentimento}
                  onChange={(e) => handleChange('consentimento', e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-seeds-green/30 bg-seeds-dark-light text-seeds-orange focus:ring-seeds-orange focus:ring-2 cursor-pointer"
                  required
                />
                <span className={`text-sm leading-relaxed ${erros.consentimento ? 'text-red-400' : 'text-gray-400'}`}>
                  Concordo com o tratamento dos meus dados pessoais conforme a Lei Geral de
                  Proteção de Dados (LGPD) para fins de processo seletivo da Seeds Tecnologia.{' '}
                  <span className="text-seeds-orange">*</span>
                </span>
              </label>
              {erros.consentimento && (
                <p className="text-red-400 text-xs mt-1 ml-7">{erros.consentimento}</p>
              )}
            </div>

            {/* Botão de envio */}
            <button
              type="submit"
              disabled={status === 'enviando'}
              className="w-full bg-seeds-orange hover:bg-orange-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-fontSatoshi font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              {status === 'enviando' ? (
                <>
                  {/* Spinner de carregamento */}
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Enviando...
                </>
              ) : (
                'Quero fazer parte! 🚀'
              )}
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}

