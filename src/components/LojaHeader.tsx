'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/ofertas', label: 'Ofertas da Semana' },
  { href: '/manipulacao', label: 'Manipulação' },
  { href: '/sobre', label: 'Sobre Nós' },
];

export default function LojaHeader() {
  const pathname = usePathname();

  return (
    <header className="w-full bg-white sticky top-0 z-30 shadow-xs">
      {/* Topo branco com Logo e Ações */}
      <div className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/logo.jpg"
              alt="Drogaria São João"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/carrinho"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0047AB] text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
              <span className="hidden sm:inline">Carrinho</span>
            </Link>
            <Link
              href="/admin"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
              <span className="hidden md:inline">Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Barra Azul de Navegação */}
      <nav className="bg-[#0047AB] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 sm:gap-6 overflow-x-auto h-11 text-sm font-medium">
          {navLinks.map((item) => {
            const ativo = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap px-3 py-1.5 rounded-md transition-colors ${
                  ativo
                    ? 'bg-white/20 text-white font-bold'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}