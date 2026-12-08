import Link from 'next/link';

export default function LojaFooter() {
  return (
    <footer className="w-full bg-[#0B2545] text-slate-300 mt-auto border-t-4 border-[#0047AB]">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
        <div className="flex flex-col gap-3">
          <div className="bg-white rounded-lg px-3 py-1.5 w-fit">
            <img
              src="/logo.jpg"
              alt="Drogaria São João"
              className="h-10 w-auto object-contain"
            />
          </div>
          <p className="text-slate-400 leading-relaxed">
            Cuidando da sua saúde com agilidade, procedência garantida e orientação farmacêutica em tempo real.
          </p>
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            Autorizada ANVISA • CRF-SP
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-white font-bold uppercase tracking-wider mb-1">Atendimento</h3>
          <span>Segunda a Sábado: 07h às 22h</span>
          <span>Domingos e Feriados: 08h às 20h</span>
          <span className="text-white font-semibold mt-1">WhatsApp: (14) 99999-0000</span>
          <span>sac@drogariasantamaria.com.br</span>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-white font-bold uppercase tracking-wider mb-1">Institucional</h3>
          <Link href="/sobre" className="hover:text-white transition-colors">Sobre Nós</Link>
          <Link href="/ofertas" className="hover:text-white transition-colors">Ofertas da Semana</Link>
          <Link href="/manipulacao" className="hover:text-white transition-colors">Farmácia de Manipulação</Link>
          <Link href="/carrinho" className="hover:text-white transition-colors">Meu Carrinho</Link>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-white font-bold uppercase tracking-wider mb-1">Formas de Pagamento</h3>
          <div className="flex flex-wrap gap-2 mt-1">
            <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">PIX (5% OFF)</span>
            <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">Visa</span>
            <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">Mastercard</span>
            <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">Elo</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>© 2026 Drogaria Santa Maria Ltda. CNPJ: 00.000.000/0001-00</span>
          <span>Farmacêutico Responsável: Dr. Carlos Eduardo • CRF-SP 00000</span>
        </div>
      </div>
    </footer>
  );
}