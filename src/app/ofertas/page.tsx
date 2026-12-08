'use client';

import React, { useEffect, useState } from 'react';
import LojaHeader from '@/components/LojaHeader';
import LojaFooter from '@/components/LojaFooter';
import { addToCart } from '@/lib/cart';

interface Produto {
  id: number;
  nome: string;
  principioAtivo: string;
  categoria: string;
  preco: number;
  precoAntigo: number | null;
  estoque: number;
  exigeReceita: boolean;
  tarja: string;
  descricao: string;
  imagemUrl: string | null;
}

const OFERTAS_FALLBACK: Produto[] = [
  {
    id: 1,
    nome: 'Dipirona Monoidratada 500mg - 20 Comprimidos',
    principioAtivo: 'Dipirona Sódica',
    categoria: 'Medicamentos',
    preco: 7.99,
    precoAntigo: 13.9,
    estoque: 150,
    exigeReceita: false,
    tarja: 'Isento',
    descricao: 'Analgésico e antitérmico indicado para alívio de dores e febre.',
    imagemUrl: null,
  },
  {
    id: 2,
    nome: 'Losartana Potássica 50mg - 30 Comprimidos',
    principioAtivo: 'Losartana Potássica',
    categoria: 'Uso Contínuo',
    preco: 11.99,
    precoAntigo: 18.5,
    estoque: 200,
    exigeReceita: true,
    tarja: 'Vermelha',
    descricao: 'Indicado para o tratamento da hipertensão arterial.',
    imagemUrl: null,
  },
  {
    id: 3,
    nome: 'Vitamina C 1g + Zinco Efervescente - 30 Tabs',
    principioAtivo: 'Ácido Ascórbico + Zinco',
    categoria: 'Vitaminas',
    preco: 27.9,
    precoAntigo: 34.9,
    estoque: 95,
    exigeReceita: false,
    tarja: 'Isento',
    descricao: 'Suplemento vitamínico auxiliar do sistema imunológico.',
    imagemUrl: null,
  },
  {
    id: 4,
    nome: 'Protetor Solar FPS 70 Toque Seco - 50g',
    principioAtivo: 'Filtros UVA/UVB',
    categoria: 'Dermocosméticos',
    preco: 67.4,
    precoAntigo: 89.9,
    estoque: 40,
    exigeReceita: false,
    tarja: 'Isento',
    descricao: 'Alta proteção solar dermatológica com controle de oleosidade.',
    imagemUrl: null,
  },
  {
    id: 5,
    nome: 'Paracetamol 750mg - 20 Comprimidos',
    principioAtivo: 'Paracetamol',
    categoria: 'Medicamentos',
    preco: 11.4,
    precoAntigo: 15.0,
    estoque: 120,
    exigeReceita: false,
    tarja: 'Isento',
    descricao: 'Redução da febre e alívio temporário de dores leves a moderadas.',
    imagemUrl: null,
  },
  {
    id: 6,
    nome: 'Ibuprofeno 600mg - 20 Comprimidos',
    principioAtivo: 'Ibuprofeno',
    categoria: 'Medicamentos',
    preco: 14.9,
    precoAntigo: 19.9,
    estoque: 85,
    exigeReceita: false,
    tarja: 'Isento',
    descricao: 'Anti-inflamatório, analgésico e antitérmico.',
    imagemUrl: null,
  },
  {
    id: 7,
    nome: 'Amoxicilina 500mg - 21 Cápsulas',
    principioAtivo: 'Amoxicilina Tri-hidratada',
    categoria: 'Medicamentos',
    preco: 26.5,
    precoAntigo: 32.0,
    estoque: 60,
    exigeReceita: true,
    tarja: 'Vermelha',
    descricao: 'Antibiótico de amplo espectro com retenção de receita.',
    imagemUrl: null,
  },
  {
    id: 8,
    nome: 'Omeprazol 20mg - 28 Cápsulas',
    principioAtivo: 'Omeprazol',
    categoria: 'Medicamentos',
    preco: 15.9,
    precoAntigo: 21.0,
    estoque: 110,
    exigeReceita: false,
    tarja: 'Isento',
    descricao: 'Indicado para tratamento de refluxo e proteção gástrica.',
    imagemUrl: null,
  },
];

function OfertaCard({ produto }: { produto: Produto }) {
  const [qty, setQty] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  const desconto =
    produto.precoAntigo && produto.precoAntigo > produto.preco
      ? Math.round(((produto.precoAntigo - produto.preco) / produto.precoAntigo) * 100)
      : 0;

  const handleComprar = () => {
    addToCart({
      id: produto.id,
      badge: produto.categoria.toUpperCase(),
      anvisa: produto.exigeReceita ? 'ANVISA • Prescrição Obrigatória' : 'ANVISA • Venda Livre (MIP)',
      nome: produto.nome,
      detalhes: `Princípio ativo: ${produto.principioAtivo}`,
      extra: produto.descricao,
      preco: produto.preco,
      unitario: `R$ ${produto.preco.toFixed(2).replace('.', ',')} / un.`,
      qtd: qty,
      exigeReceita: produto.exigeReceita,
    });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1500);
  };

  return (
    <article className="bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-100 transition-shadow p-4 flex flex-col justify-between group">
      <div>
        <div className="w-full h-40 rounded-lg bg-slate-50 flex items-center justify-center p-4 mb-4 relative border border-slate-100">
          {desconto > 0 && (
            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-red-100 text-red-600 text-[11px] font-bold">
              -{desconto}%
            </span>
          )}
          {produto.exigeReceita && (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-blue-900 text-white text-[10px] font-bold">
              Exige Receita
            </span>
          )}
          <span className="material-symbols-outlined text-[54px] text-blue-900/40 group-hover:text-red-600/70 group-hover:scale-105 transition-all">
            medication
          </span>
        </div>

        <div className="mb-3">
          <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-[11px] text-blue-900 font-semibold mb-1.5">
            {produto.categoria} • {produto.principioAtivo}
          </span>
          <h2 className="text-base font-bold text-slate-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
            {produto.nome}
          </h2>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{produto.descricao}</p>
        </div>
      </div>

      <div>
        <div className="mb-4 pt-2 border-t border-slate-100">
          {produto.precoAntigo && produto.precoAntigo > produto.preco && (
            <span className="text-xs text-slate-400 line-through block">
              De R$ {produto.precoAntigo.toFixed(2).replace('.', ',')}
            </span>
          )}
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-base text-red-600 font-bold">R$</span>
              <span className="text-2xl text-red-600 font-extrabold">
                {produto.preco.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <span className="text-[11px] text-emerald-700 font-semibold">
              {produto.estoque > 0 ? `${produto.estoque} em estoque` : 'Esgotado'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              className="w-7 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-200 rounded text-sm font-bold cursor-pointer"
            >
              -
            </button>
            <input
              readOnly
              type="text"
              value={qty}
              className="w-7 text-center bg-transparent text-sm font-semibold text-slate-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setQty((prev) => Math.min(99, prev + 1))}
              className="w-7 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-200 rounded text-sm font-bold cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            disabled={produto.estoque <= 0}
            onClick={handleComprar}
            className={`flex-1 py-2 px-3 rounded-lg text-white text-sm font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer disabled:opacity-50 ${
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
}

export default function OfertasPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');
  const [busca, setBusca] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const buscaUrl = params.get('busca');
    const catUrl = params.get('categoria');
    if (buscaUrl) setBusca(buscaUrl);
    if (catUrl) setCategoriaAtiva(catUrl);

    async function carregarOfertas() {
      try {
        const res = await fetch('/api/produtos');
        if (!res.ok) throw new Error('API indisponível');
        const dados: Produto[] = await res.json();
        setProdutos(dados.length > 0 ? dados : OFERTAS_FALLBACK);
      } catch {
        setProdutos(OFERTAS_FALLBACK);
      } finally {
        setCarregando(false);
      }
    }

    carregarOfertas();
  }, []);

  const categorias = ['Todas', ...Array.from(new Set(produtos.map((p) => p.categoria)))];

  const produtosFiltrados = produtos.filter((p) => {
    const bateCategoria = categoriaAtiva === 'Todas' || p.categoria === categoriaAtiva;
    const termo = busca.trim().toLowerCase();
    const bateBusca =
      !termo ||
      p.nome.toLowerCase().includes(termo) ||
      p.principioAtivo.toLowerCase().includes(termo);
    return bateCategoria && bateBusca;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LojaHeader />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 space-y-8">
        {/* Banner Hero Claro (mesmo padrão da Tela Inicial) */}
        <section className="rounded-xl bg-linear-to-r from-slate-100 to-white p-6 sm:p-10 shadow-sm border border-slate-200/70 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-red-600 shadow-sm border border-red-100 mb-3">
              <span className="material-symbols-outlined text-[16px]">local_offer</span>
              <span className="text-xs font-bold uppercase tracking-wider">
                Tabloide Digital • Ofertas da Semana
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Economize até <span className="text-red-600">45% OFF</span> em Medicamentos e Cuidados
            </h1>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              Preços especiais em genéricos certificados, uso contínuo, vitaminas e dermocosméticos com despacho rápido.
            </p>
          </div>

          <div className="bg-blue-900 text-white rounded-xl p-5 min-w-65 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs uppercase tracking-wider mb-1">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              Benefício Extra
            </div>
            <p className="text-base font-bold">5% OFF adicional no PIX</p>
            <p className="text-xs text-blue-100 mt-1">
              E frete grátis nas compras acima de R$ 99,00.
            </p>
          </div>
        </section>

        {/* Barra de Filtros */}
        <section className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaAtiva(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  categoriaAtiva === cat
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative md:w-72">
            <span className="material-symbols-outlined text-slate-400 text-[20px] absolute left-3 top-1/2 -translate-y-1/2">
              search
            </span>
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Filtrar ofertas..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/30"
            />
          </div>
        </section>

        {/* Grade de Produtos */}
        {carregando ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-white rounded-xl border border-slate-100 p-4 animate-pulse h-80"
              />
            ))}
          </div>
        ) : produtosFiltrados.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
            Nenhum medicamento encontrado para o filtro selecionado.
          </div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {produtosFiltrados.map((produto) => (
              <OfertaCard key={produto.id} produto={produto} />
            ))}
          </section>
        )}
      </main>

      <LojaFooter />
    </div>
  );
}