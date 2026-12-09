'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ContaClientePage() {
  const [aba, setAba] = useState<'dados' | 'pedidos' | 'receitas'>('dados');
  const [salvo, setSalvo] = useState(false);

  const [dados, setDados] = useState({
    nome: 'Maria da Silva',
    email: 'maria@exemplo.com',
    cpf: '123.456.789-00',
    telefone: '(14) 99999-1111',
    endereco: 'Rua das Flores, 240 - Centro',
  });

  const handleSalvar = (e: React.FormEvent) => {
    e.preventDefault();
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Cabeçalho da Conta */}
      <div className="rounded-xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-900 text-white font-bold text-xl flex items-center justify-center shrink-0">
            MS
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Área do Cliente
            </span>
            <h1 className="text-2xl font-bold text-slate-900">
              Olá, {dados.nome}
            </h1>
            <p className="text-xs text-slate-500">{dados.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/carrinho"
            className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
            Meu Carrinho
          </Link>
          <Link
            href="/ofertas"
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">local_offer</span>
            Ver Ofertas
          </Link>
        </div>
      </div>

      {/* Abas + Conteúdo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-3 shadow-xs flex flex-col gap-1">
          {[
            { id: 'dados', label: 'Meus Dados', icone: 'person' },
            { id: 'pedidos', label: 'Meus Pedidos', icone: 'local_shipping' },
            { id: 'receitas', label: 'Receitas Digitais', icone: 'description' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAba(item.id as 'dados' | 'pedidos' | 'receitas')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                aba === item.id
                  ? 'bg-red-600 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {item.icone}
              </span>
              {item.label}
            </button>
          ))}
        </aside>

        <section className="lg:col-span-9 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          {aba === 'dados' && (
            <form onSubmit={handleSalvar} className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                Dados Cadastrais &amp; Entrega
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={dados.nome}
                    onChange={(e) => setDados({ ...dados, nome: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    CPF (Farmácia Popular / PBM)
                  </label>
                  <input
                    type="text"
                    value={dados.cpf}
                    onChange={(e) => setDados({ ...dados, cpf: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={dados.email}
                    onChange={(e) => setDados({ ...dados, email: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp / Telefone
                  </label>
                  <input
                    type="tel"
                    value={dados.telefone}
                    onChange={(e) => setDados({ ...dados, telefone: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Endereço de Entrega
                </label>
                <input
                  type="text"
                  value={dados.endereco}
                  onChange={(e) => setDados({ ...dados, endereco: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/30"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-blue-900 hover:bg-blue-950 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Salvar Alterações
                </button>
                {salvo && (
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    Dados atualizados!
                  </span>
                )}
              </div>
            </form>
          )}

          {aba === 'pedidos' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                Histórico de Pedidos
              </h2>
              <div className="py-8 text-center flex flex-col items-center gap-2 text-slate-500">
                <span className="material-symbols-outlined text-4xl text-slate-300">
                  inventory_2
                </span>
                <p className="text-sm font-medium">
                  Seus pedidos finalizados aparecerão aqui.
                </p>
                <Link
                  href="/ofertas"
                  className="mt-2 px-4 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
                >
                  Explorar Medicamentos
                </Link>
              </div>
            </div>
          )}

          {aba === 'receitas' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  Minhas Receitas Digitais
                </h2>
                <Link
                  href="/manipulacao"
                  className="px-3.5 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
                >
                  Enviar Nova Receita
                </Link>
              </div>
              <p className="text-sm text-slate-600">
                Envie receitas médicas ou prescrições para manipulação e acompanhe a aprovação da equipe farmacêutica.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}