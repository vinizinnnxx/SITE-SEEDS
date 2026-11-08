/**
 * Contact — Seção de contato da Seeds Tecnologia.
 *
 * Exibe canais de contato (WhatsApp, e-mail, Instagram) com CTA principal.
 */
import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import contacts from '../config/contacts';

/** Cards de contato */
const CANAIS = [
  {
    titulo: 'WhatsApp',
    descricao: 'Fale com a Beatriz para orçamentos e dúvidas.',
    url: contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de saber mais.'),
    externo: true,
    icone: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    titulo: 'E-mail',
    descricao: contacts.email,
    url: `mailto:${contacts.email}`,
    externo: false,
    icone: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 4L12 13L2 4" />
      </svg>
    ),
  },
  {
    titulo: 'Instagram',
    descricao: contacts.instagram,
    url: contacts.instagramUrl,
    externo: true,
    icone: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contato-section" className="py-20 md:py-28 bg-seeds-green">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-fontSatoshi font-bold text-3xl md:text-4xl lg:text-5xl text-white">
              Vamos conversar?
            </h2>
            <p className="font-fontSwitzer text-white/70 text-lg mt-4 max-w-xl mx-auto">
              Tem um projeto em mente ou quer saber mais sobre a Seeds? Entre em contato!
            </p>
          </div>
        </ScrollReveal>

        {/* Cards de contato */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CANAIS.map((canal, i) => (
            <ScrollReveal key={canal.titulo} delay={i * 100}>
              <a
                href={canal.url}
                target={canal.externo ? '_blank' : undefined}
                rel={canal.externo ? 'noopener noreferrer' : undefined}
                className="block bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/10 hover:border-white/20 rounded-2xl p-6 text-center transition-all duration-300 group h-full"
              >
                {/* Ícone */}
                <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 rounded-xl text-white group-hover:text-seeds-orange transition-colors mb-4">
                  {canal.icone}
                </div>
                {/* Título */}
                <h3 className="font-fontSatoshi font-semibold text-white text-lg mb-1">
                  {canal.titulo}
                </h3>
                {/* Descrição */}
                <p className="font-fontSwitzer text-white/60 text-sm">
                  {canal.descricao}
                </p>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA principal */}
        <ScrollReveal delay={300}>
          <div className="text-center">
            <a
              href={contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de saber mais.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-seeds-orange hover:bg-orange-600 text-white font-fontSatoshi font-semibold text-lg px-10 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-black/30 hover:-translate-y-0.5"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Fale com a gente no WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

