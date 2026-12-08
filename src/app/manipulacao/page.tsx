'use client';

import React, { useState, useRef } from 'react';
import LojaHeader from '@/components/LojaHeader';
import LojaFooter from '@/components/LojaFooter';

const especialidades = [
  {
    icone: 'medication_liquid',
    titulo: 'Dermatologia & Cosmética',
    desc: 'Séruns, cremes anti-idade, clareadores e protetores personalizados para o seu tipo de pele.',
  },
  {
    icone: 'vaccines',
    titulo: 'Suplementação & Esporte',
    desc: 'Vitaminas, minerais quelados, pré-treinos e aminoácidos na dosagem exata da sua prescrição.',
  },
  {
    icone: 'eco',
    titulo: 'Fitoterápicos & Florais',
    desc: 'Extratos vegetais padronizados e fórmulas naturais para sono, ansiedade e bem-estar.',
  },
  {
    icone: 'pets',
    titulo: 'Manipulação Veterinária',
    desc: 'Biscoitos medicamentosos, pastas orais e suspensões saborizadas para facilitar o cuidado com pets.',
  },
];

export default function ManipulacaoPage() {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [tipoFormula, setTipoFormula] = useState('Cápsulas / Uso Oral');
  const [observacoes, setObservacoes] = useState('');
  const [arquivoNome, setArquivoNome] = useState<string | null>(null);
  const [protocolo, setProtocolo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleArquivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setArquivoNome(file ? file.name : null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numero = `MAN-${Math.floor(100000 + Math.random() * 900000)}`;
    setProtocolo(numero);
  };

  const limparFormulario = () => {
    setNome('');
    setWhatsapp('');
    setEmail('');
    setTipoFormula('Cápsulas / Uso Oral');
    setObservacoes('');
    setArquivoNome(null);
    setProtocolo(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LojaHeader />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 space-y-10">
        {/* Hero Claro Farmacêutico */}
        <section className="rounded-xl bg-linear-to-r from-slate-100 to-white p-6 sm:p-10 shadow-sm border border-slate-200/70 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-red-600 shadow-sm border border-red-100 mb-3">
              <span className="material-symbols-outlined text-[16px]">science</span>
              <span className="text-xs font-bold uppercase tracking-wider">
                Laboratório Próprio • RDC 67/2007 ANVISA
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Farmácia de <span className="text-red-600">Manipulação</span> com Precisão Farmacêutica
            </h1>
            <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed max-w-2xl">
              Preparamos fórmulas personalizadas na dose exata para o seu tratamento, com insumos rastreados, controle rigoroso de qualidade e acompanhamento direto do farmacêutico.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {[
              { num: '1', titulo: 'Envie a Receita', texto: 'Foto ou PDF direto pelo formulário.' },
              { num: '2', titulo: 'Orçamento Rápido', texto: 'Retorno do farmacêutico pelo WhatsApp.' },
              { num: '3', titulo: 'Entrega Expressa', texto: 'Fórmula produzida sob medida e entregue em casa.' },
            ].map((passo) => (
              <div
                key={passo.num}
                className="bg-white rounded-xl p-4 border border-slate-100 shadow-xs flex items-center gap-3.5"
              >
                <span className="w-8 h-8 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {passo.num}
                </span>
                <div>
                  <h2 className="font-bold text-sm text-slate-900">{passo.titulo}</h2>
                  <p className="text-xs text-slate-500">{passo.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Especialidades */}
        <section>
          <div className="mb-5">
            <span className="text-xs uppercase tracking-wider text-blue-900 font-semibold">
              Laboratório Magistral
            </span>
            <h2 className="text-2xl font-bold text-slate-900">
              Especialidades em Manipulação
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {especialidades.map((esp) => (
              <div
                key={esp.titulo}
                className="group bg-white rounded-xl border border-slate-100 hover:border-red-200 p-5 flex flex-col gap-3 shadow-sm transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-[24px]">{esp.icone}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">{esp.titulo}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{esp.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Formulário de Orçamento (mesmo layout do Rx Upload da Home) */}
        <section className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-blue-900 p-8 text-white flex flex-col justify-between gap-6">
            <div>
              <span className="inline-block px-2.5 py-1 rounded bg-white/10 text-blue-100 text-[11px] font-bold uppercase tracking-wider mb-3">
                Orçamento Gratuito
              </span>
              <h2 className="text-3xl font-bold text-white mb-3">
                Envie sua Fórmula para Orçamento
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed">
                Anexe sua prescrição médica, odontológica ou nutricional. Nossa equipe analisa os ativos e envia o orçamento sem compromisso no seu WhatsApp.
              </p>
            </div>

            <div className="space-y-3 text-xs text-blue-100 pt-4 border-t border-white/15">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-emerald-400 text-[18px]">verified_user</span>
                <span>Sigilo total de dados e receitas (LGPD)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-emerald-400 text-[18px]">inventory_2</span>
                <span>Laudo de análise em cada lote manipulado</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-emerald-400 text-[18px]">support_agent</span>
                <span>Atendimento direto com farmacêutico (CRF-SP)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 bg-white">
            {protocolo ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 gap-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[36px]">task_alt</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Orçamento Solicitado com Sucesso!
                </h3>
                <p className="text-sm text-slate-600 max-w-md">
                  Obrigado, <strong>{nome}</strong>. Seu protocolo é{' '}
                  <span className="font-mono font-bold text-red-600">{protocolo}</span>. Em instantes nossa equipe farmacêutica retornará no WhatsApp <strong>{whatsapp}</strong>.
                </p>
                <button
                  type="button"
                  onClick={limparFormulario}
                  className="mt-2 px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-colors cursor-pointer"
                >
                  Enviar nova receita
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Dados da Solicitação
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Ex: Maria da Silva"
                      className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      WhatsApp para Retorno *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="(11) 98765-4321"
                      className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      E-mail
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seuemail@exemplo.com"
                      className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Tipo de Fórmula
                    </label>
                    <select
                      value={tipoFormula}
                      onChange={(e) => setTipoFormula(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                    >
                      <option>Cápsulas / Uso Oral</option>
                      <option>Creme / Gel Dermatológico</option>
                      <option>Suplementação / Vitaminas</option>
                      <option>Fitoterápico / Floral</option>
                      <option>Uso Veterinário</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Arquivo da Receita (Foto ou PDF)
                  </label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="cursor-pointer border-2 border-dashed border-blue-900/30 rounded-xl p-5 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-blue-50/50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[32px] text-blue-900 mb-1">
                      cloud_upload
                    </span>
                    <span className="text-sm font-medium text-slate-800">
                      Clique para selecionar a foto ou PDF da receita
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleArquivo}
                      className="hidden"
                    />
                    {arquivoNome && (
                      <span className="mt-2 text-xs text-emerald-700 font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">check_circle</span>
                        {arquivoNome}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Observações
                  </label>
                  <textarea
                    rows={3}
                    value={observacoes}
                    onChange={(e) => setObservacoes(e.target.value)}
                    placeholder="Informe alergias, preferência por retirada ou entrega..."
                    className="w-full p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">send</span>
                  Solicitar Orçamento Gratuito
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <LojaFooter />
    </div>
  );
}