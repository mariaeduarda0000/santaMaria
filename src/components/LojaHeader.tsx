'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getCartCount } from '@/lib/cart';

const navLinks = [
  { href: '/', label: 'Início / Catálogo' },
  { href: '/ofertas', label: 'Ofertas da Semana' },
  { href: '/manipulacao', label: 'Manipulação' },
  { href: '/sobre', label: 'Sobre Nós' },
];

export default function LojaHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  useEffect(() => {
    const atualizarBadge = () => setCartCount(getCartCount());
    atualizarBadge();

    window.addEventListener('cart-updated', atualizarBadge);
    window.addEventListener('storage', atualizarBadge);
    return () => {
      window.removeEventListener('cart-updated', atualizarBadge);
      window.removeEventListener('storage', atualizarBadge);
    };
  }, []);

  const handleBuscar = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (busca.trim()) params.set('busca', busca.trim());
    if (categoria !== 'Todas') params.set('categoria', categoria);
    const query = params.toString();
    router.push(query ? `/ofertas?${query}` : '/ofertas');
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
      {/* Top Bar - Azul Marinho */}
      <div className="bg-blue-900 text-white px-4 sm:px-6">
        <div className="max-w-7xl mx-auto h-9 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-blue-100">
              <span className="material-symbols-outlined text-[16px]">support_agent</span>
              Tele-Farmácia: (11) 98765-4321
            </span>
            <span className="text-white/30 hidden sm:inline">|</span>
            <span className="hidden sm:inline text-white/90">
              Frete Grátis em compras acima de R$ 99
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-blue-100">
              <span className="material-symbols-outlined text-[16px]">local_shipping</span>
              Entrega: <strong className="text-white">São Paulo - SP</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between gap-4 lg:gap-6">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/logo.jpg"
              alt="Drogaria Santa Maria"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <form
            onSubmit={handleBuscar}
            className="flex-1 max-w-2xl hidden md:flex items-center"
          >
            <div className="flex w-full rounded-lg bg-slate-100 p-1 gap-1 border border-slate-200 focus-within:border-blue-900/40 transition-colors">
              <div className="relative flex items-center px-2 rounded bg-white">
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="appearance-none bg-transparent pr-6 pl-1 py-1.5 text-sm text-slate-700 outline-none cursor-pointer"
                >
                  <option value="Todas">Todas as Categorias</option>
                  <option value="Medicamentos">Medicamentos</option>
                  <option value="Uso Contínuo">Uso Contínuo</option>
                  <option value="Vitaminas">Vitaminas</option>
                  <option value="Dermocosméticos">Dermocosméticos</option>
                </select>
                <span className="material-symbols-outlined absolute right-1 pointer-events-none text-slate-500 text-[18px]">
                  expand_more
                </span>
              </div>
              <div className="relative flex-1 flex items-center">
                <input
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="w-full bg-transparent px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  placeholder="Buscar medicamentos, princípios ativos..."
                  type="text"
                />
                <button
                  aria-label="Buscar"
                  className="flex items-center justify-center px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                  type="submit"
                >
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </button>
              </div>
            </div>
          </form>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/login-farmaceutico"
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-900 text-white text-sm font-medium hover:bg-blue-950 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">medical_services</span>
              Área Farmacêutico
            </Link>

            <Link
              href="/perfil"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 text-slate-800 text-sm font-medium hover:bg-slate-200 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-red-600">person</span>
              <span className="hidden sm:inline">Minha Conta</span>
            </Link>

            <Link
              href="/carrinho"
              aria-label="Carrinho de Compras"
              className="relative flex items-center justify-center p-2 rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center h-5 min-w-5 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold leading-none shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Sub-Nav */}
      <div className="px-4 sm:px-6 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto h-11 flex items-center justify-between gap-4">
          <nav className="flex items-center gap-5 sm:gap-7 text-sm overflow-x-auto">
            {navLinks.map((item) => {
              const ativo = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap py-2.5 transition-colors border-b-2 ${
                    ativo
                      ? 'text-red-600 font-bold border-red-600'
                      : 'text-slate-600 hover:text-red-600 font-medium border-transparent'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 text-sm text-blue-900 shrink-0">
            <Link
              href="/receita"
              className="flex items-center gap-1.5 font-medium hover:text-red-600 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">verified</span>
              Receituário Digital &amp; Controle Sanitário
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}