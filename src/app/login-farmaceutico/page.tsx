'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import LojaHeader from '@/components/LojaHeader';
import LojaFooter from '@/components/LojaFooter';

export default function LoginFarmaceuticoPage() {
  const router = useRouter();
  const [modo, setModo] = useState<'login' | 'cadastro'>('login');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const [nome, setNome] = useState('');
  const [crf, setCrf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);

    const endpoint =
      modo === 'login'
        ? '/api/farmaceutico/login'
        : '/api/farmaceutico/cadastro';

    const payload =
      modo === 'login'
        ? { email, senha }
        : { nome, crf, email, senha };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setErro(data.erro || 'Não foi possível autenticar.');
        setCarregando(false);
        return;
      }

      localStorage.setItem(
        'farmaceutico_logado',
        JSON.stringify(data.farmaceutico)
      );

      router.push(data.redirectTo || '/admin/pdv');
    } catch {
      setErro('Erro de conexão com o servidor.');
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LojaHeader />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-blue-900 text-white p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="bg-white rounded-xl p-3 w-fit mb-6">
                <img
                  src="/logo.jpg"
                  alt="Drogaria Santa Maria"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-blue-100 text-[11px] font-bold uppercase tracking-wider mb-3">
                <span className="material-symbols-outlined text-[15px]">
                  medical_services
                </span>
                Acesso Restrito • CRF-SP
              </span>
              <h1 className="text-2xl font-bold leading-snug">
                Área do Farmacêutico &amp; PDV
              </h1>
              <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                Faça login ou cadastre seu CRF para acessar o ponto de venda (PDV), controle de estoque e validação de receitas.
              </p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl p-4 text-xs text-blue-100 space-y-1">
              <p className="font-bold text-white">Acesso de teste (Seed):</p>
              <p>
                E-mail:{' '}
                <span className="font-mono text-white">
                  carlos@santamaria.com.br
                </span>
              </p>
              <p>
                Senha: <span className="font-mono text-white">123456</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => {
                  setModo('login');
                  setErro(null);
                }}
                className={`py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  modo === 'login'
                    ? 'bg-white text-blue-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Entrar no PDV
              </button>
              <button
                type="button"
                onClick={() => {
                  setModo('cadastro');
                  setErro(null);
                }}
                className={`py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  modo === 'cadastro'
                    ? 'bg-white text-red-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Cadastrar Farmacêutico
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {modo === 'cadastro' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Ex: Dra. Fernanda Souza"
                      className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Registro CRF *
                    </label>
                    <input
                      type="text"
                      required
                      value={crf}
                      onChange={(e) => setCrf(e.target.value)}
                      placeholder="Ex: CRF-SP 60421"
                      className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  E-mail Profissional *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="farmaceutico@santamaria.com.br"
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Senha *
                </label>
                <input
                  type="password"
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                />
              </div>

              {erro && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">
                    error
                  </span>
                  {erro}
                </div>
              )}

              <button
                type="submit"
                disabled={carregando}
                className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-bold shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {modo === 'login' ? 'login' : 'person_add'}
                </span>
                {carregando
                  ? 'Autenticando...'
                  : modo === 'login'
                  ? 'Entrar e Ir para o PDV'
                  : 'Cadastrar e Acessar PDV'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/"
                className="text-xs font-semibold text-slate-500 hover:text-blue-900 transition-colors"
              >
                ← Voltar para a loja
              </Link>
            </div>
          </div>
        </div>
      </main>

      <LojaFooter />
    </div>
  );
}