'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import LojaHeader from '@/components/LojaHeader';
import { addToCart } from '@/lib/cart';

interface DestaqueProduto {
  id: number;
  nome: string;
  detalhe: string;
  desconto: string;
  precoAntigo: string;
  precoAtual: number;
  precoFormatado: string;
  imagem: string;
}

const PRODUTOS_DESTAQUE: DestaqueProduto[] = [
  {
    id: 1,
    nome: 'Dipirona Monoidratada 500mg',
    detalhe: '500mg • 20 Comprimidos',
    desconto: '-42%',
    precoAntigo: 'R$ 13,90',
    precoAtual: 7.99,
    precoFormatado: '7,99',
    imagem:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZhG_gVpESP35KQNw9BPDmo2eBGTASJB0ds2JAUMi97aUBWIrB1Yit859aNjUFkHAytMuWLu4uYotKDExYdbtLiS9ZDNMy853QiCkwj4f6a-apZ8Uf6uNh84TvxI04M0YcVC9fhqhcL_HBloc6UyrR5oDuGE8Rl8QIC7qinyrANEaOj5gOmxYTpytOcw6SNLiMwn1g1xcUQABH_hEKusH2kc_nUCEyEq2APzl0LktM',
  },
  {
    id: 2,
    nome: 'Losartana Potássica 50mg',
    detalhe: '50mg • 30 Comprimidos',
    desconto: '-35%',
    precoAntigo: 'R$ 18,50',
    precoAtual: 11.99,
    precoFormatado: '11,99',
    imagem:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA042VeIxyLIo_P8djBfTeign0t890Y8G-E-vGCefcpESDiPVNdPSh2WcLlOrz4z8y929ppkXdRNgsu998Pl3IgeorVCPNOEyVZnNATqSAX7_L7Vf82az414U982duIwDtIZ6zqam9TjajpHrjqX1FQ6j3BdVhorcM9vY6KV45veeSoR_C0GMEAI7lWb6V3SdDZrp88-nISVKclEQqRCWxDN6CRQCrLHdnnFHd9ZCJI',
  },
  {
    id: 3,
    nome: 'Vitamina C 1g Efervescente',
    detalhe: '1000mg + Zinco • 30 Tabs',
    desconto: '-20%',
    precoAntigo: 'R$ 34,90',
    precoAtual: 27.9,
    precoFormatado: '27,90',
    imagem:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCDpv_P8uo4xRJP9WkqcJAMtV1VzbuKrS4vYrsniznPbjVsPR7nCkaeIyTaMMWvG6o8eQNC7w6sjsnGsGoVFhCfzcvxoC55eYpPRDQsawqIWuDx4V4Z1_ok-8J6qn8KnrOz0ISt1ukMKzo4pyI0vHl3glmx8cXA7Ms5AP_2py58nqEaCxrWD6GHCnL2sBdGo6PqdevPf_CguRUGAPIKqyrGk_L9nhnFITJsWBshSnf4',
  },
  {
    id: 4,
    nome: 'Protetor Solar FPS 70 Toque Seco',
    detalhe: 'FPS 70 • Gel-Creme 50g',
    desconto: '-25%',
    precoAntigo: 'R$ 89,90',
    precoAtual: 67.4,
    precoFormatado: '67,40',
    imagem:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAKjsg0Wcqy_lueDpiTL9oRCzTPVPU7dO5Od0jRprCwNnZVWjINwmYLwZs3V7CR1chvI7GQCABwrK40Qri5WGPb21yjo0t6zMd3CXCCBBIUWSplhL0uaYSGxrBh4JxEwlorp3zBBzvMFe6XuH9fHaw-3HyVxbwM5Ao-GXthEjHjICdSBkAKQrPdesgvXwe3uHHjYRE1EKIlYOwWPA3hekFhgNw1oeL87BbAvZuL1AjY',
  },
];

// Card de produto com controle individual de quantidade e feedback de adição
const ProductCard = ({
  produto,
  onAddToCart,
}: {
  produto: DestaqueProduto;
  onAddToCart: (produto: DestaqueProduto, qty: number) => void;
}) => {
  const [qty, setQty] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  const handleComprar = () => {
    onAddToCart(produto, qty);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1500);
  };

  return (
    <article className="bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-100 transition-shadow p-space-md flex flex-col justify-between group">
      <div>
        <div className="w-full h-44 rounded-lg bg-slate-50 flex items-center justify-center p-space-sm mb-space-md overflow-hidden relative">
          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-red-100 text-red-600 text-[10px] font-bold">
            {produto.desconto}
          </div>
          <img
            alt={produto.nome}
            className="max-h-36 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            src={produto.imagem}
          />
        </div>
        <div className="mb-space-sm">
          <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-xs text-blue-900 font-medium mb-1">
            {produto.detalhe}
          </span>
          <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-red-600 transition-colors">
            {produto.nome}
          </h3>
        </div>
      </div>

      <div>
        <div className="mb-space-md pt-space-xs">
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-slate-400 line-through">
              {produto.precoAntigo}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg text-red-600 font-bold">R$</span>
            <span className="text-3xl text-red-600 font-bold">
              {produto.precoFormatado}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-space-xs">
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
            <button
              type="button"
              className="w-7 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-200 rounded text-sm font-bold transition-colors cursor-pointer"
              onClick={() => setQty((prev) => Math.max(1, prev - 1))}
            >
              -
            </button>
            <input
              className="w-8 text-center bg-transparent text-sm font-semibold text-slate-900 focus:outline-none"
              readOnly
              type="text"
              value={qty}
            />
            <button
              type="button"
              className="w-7 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-200 rounded text-sm font-bold transition-colors cursor-pointer"
              onClick={() => setQty((prev) => Math.min(99, prev + 1))}
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleComprar}
            className={`flex-1 py-2 px-3 rounded-lg text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer ${
              adicionado
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              {adicionado ? 'check' : 'shopping_bag'}
            </span>
            {adicionado ? 'Adicionado' : 'Comprar'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default function PharmacyPage() {
  const router = useRouter();
  const [fileName, setFileName] = useState('');
  const [rxSuccess, setRxSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Carrega a quantidade atual do carrinho salva no navegador
  useEffect(() => {
    try {
      const saved = localStorage.getItem('carrinho_itens');
      if (saved) {
        const items: { quantidade: number }[] = JSON.parse(saved);
        const total = items.reduce((acc, item) => acc + (item.quantidade || 0), 0);
        setCartCount(total);
      }
    } catch {
      setCartCount(0);
    }
  }, []);

  const handleAddToCart = (produto: DestaqueProduto, qty: number) => {
  addToCart({
    id: produto.id,
    badge: 'OFERTA',
    anvisa: 'ANVISA • Regularizado',
    nome: produto.nome,
    detalhes: produto.detalhe,
    extra: 'Produto original com procedência garantida',
    preco: produto.precoAtual,
    unitario: `R$ ${produto.precoFormatado} / un.`,
    qtd: qty,
  });
};

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/ofertas');
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleRxSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRxSuccess(true);
    setFileName('');
    e.currentTarget.reset();

    setTimeout(() => {
      document
        .getElementById('rx-success')
        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  };

  return (
    <>
      {/* HEADER FIXO */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
        {/* Top Bar - Azul Marinho */}
        <div className="bg-blue-900 text-white px-margin">
          <div className="max-w-7xl mx-auto h-9 flex items-center justify-between text-xs sm:text-sm">
            <div className="flex items-center gap-space-md">
              <span className="flex items-center gap-space-xs text-blue-100">
                <span className="material-symbols-outlined text-[16px]">
                  support_agent
                </span>
                Tele-Farmácia: (11) 98765-4321
              </span>
              <span className="text-white/30 hidden sm:inline">|</span>
              <span className="hidden sm:inline text-white/90">
                Frete Grátis em compras acima de R$ 99
              </span>
            </div>
            <div className="flex items-center gap-space-md">
              <span className="flex items-center gap-space-xs text-blue-100">
                <span className="material-symbols-outlined text-[16px]">
                  local_shipping
                </span>
                Entrega: <strong className="text-white">São Paulo - SP</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="px-margin bg-white">
          <div className="max-w-7xl mx-auto h-20 flex items-center justify-between gap-space-lg">
            <Link href="/" className="flex items-center shrink-0">
              <img
                src="/logo.jpg"
                alt="Drogaria Santa Maria"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <form
              onSubmit={handleSearch}
              className="flex-1 max-w-2xl hidden md:flex items-center"
            >
              <div className="flex w-full rounded-lg bg-slate-100 p-1 gap-1 border border-slate-200 focus-within:border-blue-900/40 transition-colors">
                <div className="relative flex items-center px-space-sm rounded bg-white">
                  <select className="appearance-none bg-transparent pr-space-lg pl-space-xs py-space-xs text-sm text-slate-700 outline-none cursor-pointer">
                    <option>Todas as Categorias</option>
                    <option>Medicamentos</option>
                    <option>Genéricos</option>
                    <option>Manipulação</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-space-xs pointer-events-none text-slate-500 text-[18px]">
                    expand_more
                  </span>
                </div>
                <div className="relative flex-1 flex items-center">
                  <input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-transparent px-space-md py-space-xs text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    placeholder="Buscar medicamentos, princípios ativos..."
                    type="text"
                  />
                  <button
                    aria-label="Buscar"
                    className="flex items-center justify-center px-space-md py-space-xs rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                    type="submit"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      search
                    </span>
                  </button>
                </div>
              </div>
            </form>

            <div className="flex items-center gap-space-md shrink-0">
              <Link
                href="/admin"
                className="hidden lg:flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-blue-900 text-white text-sm font-medium hover:bg-blue-950 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  medical_services
                </span>
                Área Farmacêutico
              </Link>

              <Link
                href="/cliente"
                className="flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-slate-100 text-slate-800 text-sm font-medium hover:bg-slate-200 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-red-600">
                  person
                </span>
                <span className="hidden sm:inline">Minha Conta</span>
              </Link>

              <Link
                href="/carrinho"
                aria-label="Carrinho de Compras"
                className="relative flex items-center justify-center p-space-sm rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              >
                <span className="material-symbols-outlined text-[24px]">
                  shopping_bag
                </span>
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
        <div className="px-margin bg-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto h-11 flex items-center justify-between">
            <nav className="flex items-center gap-space-lg text-sm">
              <Link
                href="/"
                className="text-red-600 transition-colors py-2 font-semibold"
              >
                Início / Catálogo
              </Link>
              <Link
                href="/ofertas"
                className="text-slate-600 hover:text-red-600 transition-colors py-2 font-medium"
              >
                Ofertas da Semana
              </Link>
              <Link
                href="/manipulacao"
                className="text-slate-600 hover:text-red-600 transition-colors py-2 font-medium"
              >
                Manipulação
              </Link>
              <Link
                href="/sobre"
                className="text-slate-600 hover:text-red-600 transition-colors py-2 font-medium"
              >
                Sobre Nós
              </Link>
            </nav>
            <div className="hidden md:flex items-center gap-space-md text-sm text-blue-900">
              <a
                href="#receituario-digital"
                className="flex items-center gap-space-xs font-medium hover:text-red-600 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  verified
                </span>
                Receituário Digital &amp; Controle Sanitário
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="w-full pt-40 flex-1 bg-slate-50 pb-space-xl">
        <div className="flex flex-col w-full">
          {/* Notification Pill */}
          <section className="max-w-7xl mx-auto w-full px-margin mb-space-md">
            <div className="bg-white rounded-xl px-space-md py-space-xs flex flex-wrap items-center justify-between gap-space-sm shadow-sm border border-slate-100">
              <div className="flex items-center gap-space-sm">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  Plantão Logístico Ativo:
                </span>
                <span className="text-sm text-slate-600">
                  Entregas em até <strong>1h45min</strong>.
                </span>
              </div>
              <div className="flex items-center gap-space-md text-xs font-medium text-blue-900">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">
                    verified
                  </span>
                  Lotes Auditados Hoje
                </span>
              </div>
            </div>
          </section>

          {/* Hero Section */}
          <section className="max-w-7xl mx-auto w-full px-margin mb-space-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
              <div className="lg:col-span-8 relative overflow-hidden rounded-xl bg-linear-to from-slate-100 to-white p-space-xl flex flex-col justify-between shadow-sm border border-slate-200/60 min-h-115">
                <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 lg:opacity-40 mix-blend-multiply pointer-events-none hidden sm:block">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDGvQTfxD6avOSjkFf63MOHX7cuVMvTTjTchQB-T9BNlzSD6a7eERZmlRFdflCKkloahZ40HB9TsEFI6jcJrYHD6vTnFF5FEwcT5krWkLD1_w5ujfujamisM2Q1Q14dklOvhYLpsfmwwrbTFYZFJPHSk2_INT3GnzmStJGJNMyLbIpnUhDi55BqNgkG4Obav17064uBRZXQxMnBuuqWbw_jt78Z5qB64OPBC93aX2c2')",
                    }}
                  ></div>
                </div>
                <div className="relative z-10 max-w-xl">
                  <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-white text-red-600 shadow-sm border border-red-100 mb-space-md">
                    <span className="material-symbols-outlined text-[18px]">
                      bolt
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Despacho Ultra Rápido • Até 2 Horas
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-space-sm">
                    Cuidado Contínuo,{' '}
                    <span className="text-red-600">Preço Justo</span> &amp;
                    Precisão Farmacêutica.
                  </h1>
                  <p className="text-lg text-slate-600 max-w-lg mb-space-lg">
                    Garanta seus tratamentos regulares com até{' '}
                    <strong>45% OFF</strong> em genéricos certificados,
                    polivitamínicos puros e dermocosméticos.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md">
                    <Link
                      href="/ofertas"
                      className="px-space-lg py-space-md rounded-lg bg-red-600 text-white text-sm font-bold shadow-md hover:bg-red-700 transition-all flex items-center gap-space-xs group"
                    >
                      <span>Explorar Ofertas do Mês</span>
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-space-md">
                <div className="bg-white rounded-xl p-space-lg shadow-sm border border-slate-100 flex flex-col justify-between flex-1 relative group">
                  <div className="flex items-start justify-between gap-space-xs mb-space-sm">
                    <div>
                      <span className="text-xs text-red-600 uppercase tracking-wider font-semibold">
                        Programa Cuidados
                      </span>
                      <h2 className="text-xl font-bold text-slate-900 mt-1">
                        Uso Contínuo &amp; Hipertensão
                      </h2>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-red-100 text-red-600 text-xs font-bold">
                      -38%
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-space-md">
                    Economize programando a entrega mensal de anti-hipertensivos,
                    estatinas e hipoglicemiantes.
                  </p>
                  <div className="flex items-center justify-between pt-space-xs">
                    <div className="flex flex-col">
                      <span className="text-sm text-slate-400 line-through">
                        De R$ 112,90
                      </span>
                      <span className="text-2xl text-red-600 font-bold">
                        R$ 69,99
                        <span className="text-sm text-slate-500 font-normal">
                          /mês
                        </span>
                      </span>
                    </div>
                    <Link
                      href="/ofertas"
                      className="p-space-sm rounded-lg bg-slate-100 text-slate-800 hover:bg-red-600 hover:text-white transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="bg-blue-900/5 rounded-xl p-space-lg shadow-sm border border-blue-900/10 flex flex-col justify-between flex-1 relative">
                  <div className="flex items-start justify-between gap-space-xs mb-space-sm">
                    <div>
                      <span className="text-xs text-blue-900 uppercase tracking-wider font-semibold">
                        Dermo Clínico
                      </span>
                      <h2 className="text-xl font-bold text-slate-900 mt-1">
                        Fotoproteção Médica
                      </h2>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-blue-900 text-white text-xs font-bold">
                      Brinde Exclusivo
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-space-xs">
                    <Link
                      href="/ofertas"
                      className="p-space-sm rounded-lg bg-white text-blue-900 hover:bg-red-600 hover:text-white transition-colors shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        chevron_right
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="max-w-7xl mx-auto w-full px-margin mb-space-xl">
            <div className="flex items-center justify-between mb-space-md">
              <div>
                <span className="text-xs uppercase tracking-wider text-blue-900 font-semibold">
                  Navegação Clínica Rápida
                </span>
                <h2 className="text-2xl font-bold text-slate-900">
                  Categorias em Destaque
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-space-md">
              {[
                'Medicamentos',
                'Dermocosméticos',
                'Vitaminas',
                'Cuidados Diários',
                'Mamãe & Bebê',
                'Aparelhos & Testes',
              ].map((cat, i) => (
                <Link
                  key={i}
                  href="/ofertas"
                  className="group bg-white hover:bg-slate-50 rounded-xl p-space-md shadow-sm border border-slate-100 hover:border-red-200 transition-all duration-200 flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center mb-space-sm group-hover:scale-110 transition-all duration-200">
                    <span className="material-symbols-outlined text-[28px]">
                      medical_services
                    </span>
                  </div>
                  <span className="font-semibold text-slate-800 group-hover:text-red-600 transition-colors">
                    {cat}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Product Grid */}
          <section
            className="max-w-7xl mx-auto w-full px-margin mb-space-xl"
            id="catalogo-destaques"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">
                  Medicamentos e Itens Mais Procurados
                </h2>
              </div>
              <Link
                href="/ofertas"
                className="text-sm font-bold text-blue-900 hover:text-red-600 transition-colors flex items-center gap-1"
              >
                Ver todas as ofertas
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
              {PRODUTOS_DESTAQUE.map((produto) => (
                <ProductCard
                  key={produto.id}
                  produto={produto}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </section>

          {/* Rx Upload Form */}
          <section
            className="max-w-7xl mx-auto w-full px-margin mb-space-xl"
            id="receituario-digital"
          >
            <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Bloco Esquerdo - Azul Marinho */}
              <div className="lg:col-span-5 bg-blue-900 p-space-xl text-white flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-space-sm text-white">
                    Envie sua Receita Médica
                  </h2>
                  <p className="text-base text-blue-100 mb-space-lg">
                    Nossos farmacêuticos analisam sua prescrição e criam um
                    carrinho pronto com as melhores opções.
                  </p>
                </div>
              </div>

              {/* Bloco Direito - Formulário */}
              <div className="lg:col-span-7 p-space-xl flex flex-col justify-between bg-white">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">
                    Formulário de Envio
                  </h3>
                  <form
                    className="flex flex-col gap-space-md"
                    onSubmit={handleRxSubmit}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-slate-700">
                          Nome Completo *
                        </label>
                        <input
                          required
                          type="text"
                          className="h-11 px-space-md rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                          placeholder="Ex: Roberto Silva Mendes"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-slate-700">
                          WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          className="h-11 px-space-md rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900/40"
                          placeholder="(11) 98765-4321"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-slate-700">
                        Arquivo da Receita
                      </label>
                      <div
                        className="cursor-pointer border-2 border-dashed border-blue-900/30 rounded-xl p-space-lg flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-blue-50/50 transition-colors"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <span className="material-symbols-outlined text-[32px] text-blue-900 mb-2">
                          cloud_upload
                        </span>
                        <p className="text-sm font-medium text-slate-800">
                          Clique para selecionar o arquivo
                        </p>
                        <input
                          type="file"
                          className="hidden"
                          ref={fileInputRef}
                          onChange={handleFileSelected}
                        />
                        {fileName && (
                          <div className="mt-2 text-xs text-emerald-700 font-bold flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">
                              check_circle
                            </span>
                            <span>{fileName}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        send
                      </span>{' '}
                      Enviar Prescrição
                    </button>
                  </form>
                </div>

                {rxSuccess && (
                  <div
                    id="rx-success"
                    className="mt-space-md p-space-md rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-space-sm"
                  >
                    <span className="material-symbols-outlined text-emerald-600 text-[24px]">
                      task_alt
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">
                        Receita Recebida com Sucesso!
                      </span>
                      <span className="text-xs text-emerald-700">
                        Nossa farmacêutica entrará em contato via WhatsApp.
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="max-w-7xl mx-auto w-full px-margin mb-space-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">
                  Confiança de Quem Cuida da Família Conosco
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
              <div className="bg-white rounded-xl p-space-lg shadow-sm border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex text-yellow-400 mb-3">
                    <span className="material-symbols-outlined text-[18px]">
                      star
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      star
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      star
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      star
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      star
                    </span>
                  </div>
                  <p className="text-base text-slate-700 mb-space-md italic">
                    &quot;Enviei a foto da receita do meu pai para pressão e
                    colesterol pelo site. Em 5 minutos a farmacêutica me chamou
                    no WhatsApp. Chegou em casa em 1 hora e meia!&quot;
                  </p>
                </div>
                <div className="flex items-center gap-space-sm pt-space-sm border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
                    MS
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">
                      Mariana Silveira
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Floating Action Button */}
          <aside className="fixed bottom-6 right-6 z-40">
            <a
              className="flex items-center gap-space-sm bg-emerald-600 text-white px-space-md py-space-sm rounded-full shadow-lg hover:shadow-xl hover:bg-emerald-700 transition-all group"
              href="https://wa.me/5511987654321"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined text-[24px]">
                chat
              </span>
              <span className="text-sm font-bold hidden sm:inline">
                Falar com Farmacêutico
              </span>
            </a>
          </aside>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-[#0B2545] text-slate-300 mt-auto border-t-4 border-[#0047AB]">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          {/* Coluna 1 */}
          <div className="flex flex-col gap-3">
            <div className="bg-white rounded-lg px-3 py-1.5 w-fit">
              <img
                src="/logo.jpg"
                alt="Drogaria São João"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 leading-relaxed">
              Cuidando da sua saúde com agilidade, procedência garantida e
              orientação farmacêutica em tempo real.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <span className="material-symbols-outlined text-[16px]">
                verified
              </span>
              Autorizada ANVISA • CRF-SP
            </div>
          </div>

          {/* Coluna 2 */}
          <div className="flex flex-col gap-2">
            <h3 className="text-white font-bold uppercase tracking-wider mb-1">
              Atendimento
            </h3>
            <span>Segunda a Sábado: 07h às 22h</span>
            <span>Domingos e Feriados: 08h às 20h</span>
            <span className="text-white font-semibold mt-1">
              WhatsApp: (14) 99999-0000
            </span>
            <span>sac@drogariasantamaria.com.br</span>
          </div>

          {/* Coluna 3 */}
          <div className="flex flex-col gap-2">
            <h3 className="text-white font-bold uppercase tracking-wider mb-1">
              Institucional
            </h3>
            <Link href="/sobre" className="hover:text-white transition-colors">
              Sobre Nós
            </Link>
            <Link
              href="/ofertas"
              className="hover:text-white transition-colors"
            >
              Ofertas da Semana
            </Link>
            <Link
              href="/manipulacao"
              className="hover:text-white transition-colors"
            >
              Farmácia de Manipulação
            </Link>
            <a
              href="#receituario-digital"
              className="hover:text-white transition-colors"
            >
              Envio de Receitas Digitais
            </a>
          </div>

          {/* Coluna 4 */}
          <div className="flex flex-col gap-2">
            <h3 className="text-white font-bold uppercase tracking-wider mb-1">
              Formas de Pagamento
            </h3>
            <div className="flex flex-wrap gap-2 mt-1">
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">
                PIX (5% OFF)
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">
                Visa
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">
                Mastercard
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">
                Elo
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>
              © 2026 Drogaria Santa Maria Ltda. CNPJ: 00.000.000/0001-00
            </span>
            <span>
              Farmacêutico Responsável: Dr. Carlos Eduardo • CRF-SP 00000
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}