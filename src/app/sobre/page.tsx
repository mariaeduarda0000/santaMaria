import Link from 'next/link';
import LojaHeader from '@/components/LojaHeader';
import LojaFooter from '@/components/LojaFooter';

const pilares = [
  {
    icone: 'favorite',
    titulo: 'Missão',
    texto: 'Promover saúde e bem-estar com acesso facilitado a medicamentos de procedência garantida, manipulação precisa e atenção farmacêutica humanizada.',
  },
  {
    icone: 'visibility',
    titulo: 'Visão',
    texto: 'Ser referência regional em cuidado farmacêutico digital e presencial, unindo tecnologia de rastreabilidade ao acolhimento de uma drogaria de confiança.',
  },
  {
    icone: 'verified',
    titulo: 'Valores',
    texto: 'Ética profissional, rigor sanitário, transparência nos preços, respeito ao paciente e responsabilidade em cada dispensação.',
  },
];

const diferenciais = [
  {
    icone: 'fact_check',
    titulo: 'Conformidade ANVISA & SNGPC',
    texto: 'Controle rigoroso de medicamentos sujeitos a controle especial (Portaria 344/98) e antimicrobianos (RDC 471/2021).',
  },
  {
    icone: 'inventory',
    titulo: 'Rastreabilidade e Controle FIFO',
    texto: 'Monitoramento contínuo de lotes e datas de validade, garantindo medicamentos sempre dentro dos padrões ideais de conservação.',
  },
  {
    icone: 'stethoscope',
    titulo: 'Farmacêutico em Tempo Integral',
    texto: 'Orientação técnica disponível durante todo o horário de funcionamento para tirar dúvidas sobre posologia e interações.',
  },
  {
    icone: 'local_shipping',
    titulo: 'Entrega Ágil e Segura',
    texto: 'Logística preparada para entregar seus medicamentos com rapidez, embalagem lacrada e acompanhamento do pedido.',
  },
];

export default function SobrePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LojaHeader />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 space-y-10">
        {/* Hero Institucional Claro */}
        <section className="rounded-xl bg-linear-to-r from-slate-100 to-white p-6 sm:p-10 shadow-sm border border-slate-200/70 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-red-600 shadow-sm border border-red-100 mb-3">
              <span className="material-symbols-outlined text-[16px]">local_pharmacy</span>
              <span className="text-xs font-bold uppercase tracking-wider">
                Nossa História &amp; Compromisso
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Tradição, Ética e <span className="text-red-600">Cuidado Real</span> com a Sua Saúde
            </h1>
            <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
              Nascemos com o propósito de oferecer mais do que medicamentos: entregamos orientação responsável, preços justos e soluções completas em drogaria e manipulação para cuidar de você e da sua família em todas as fases da vida.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 shrink-0">
            <img
              src="/logo.jpg"
              alt="Drogaria São João"
              className="h-24 w-auto object-contain"
            />
          </div>
        </section>

        {/* Missão, Visão e Valores */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pilares.map((item) => (
            <div
              key={item.titulo}
              className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm flex flex-col gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">{item.icone}</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{item.titulo}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.texto}</p>
            </div>
          ))}
        </section>

        {/* Diferenciais Sanitários */}
        <section>
          <div className="mb-5">
            <span className="text-xs uppercase tracking-wider text-blue-900 font-semibold">
              Qualidade &amp; Segurança
            </span>
            <h2 className="text-2xl font-bold text-slate-900">
              Nosso Compromisso Sanitário
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {diferenciais.map((dif) => (
              <div
                key={dif.titulo}
                className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-blue-900 text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">{dif.icone}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{dif.titulo}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{dif.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Responsável Técnico e Atalhos */}
        <section className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Atendimento e Responsabilidade Técnica
            </h2>
            <p className="text-sm text-slate-600">
              Todas as operações seguem rigorosamente as normas da Agência Nacional de Vigilância Sanitária (ANVISA) e do Conselho Regional de Farmácia de São Paulo.
            </p>
            <ul className="text-sm text-slate-700 space-y-2 pt-2">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-red-600 text-[18px]">badge</span>
                <span><strong>Farmacêutico Responsável:</strong> Dr. Carlos Eduardo • CRF-SP 00000</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-red-600 text-[18px]">schedule</span>
                <span><strong>Horário:</strong> Seg a Sáb das 07h às 22h | Dom e Feriados das 08h às 20h</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-red-600 text-[18px]">call</span>
                <span><strong>WhatsApp / SAC:</strong> (14) 99999-0000 • sac@drogariasantamaria.com.br</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 flex flex-col gap-3">
            <h3 className="font-bold text-slate-900">Precisa de ajuda agora?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Confira as promoções ativas da semana ou envie sua prescrição para orçamento no nosso laboratório de manipulação.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              <Link
                href="/ofertas"
                className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
              >
                Ver Ofertas da Semana
              </Link>
              <Link
                href="/manipulacao"
                className="px-4 py-2.5 rounded-lg bg-blue-900 text-white text-xs font-bold hover:bg-blue-950 transition-colors"
              >
                Orçar Manipulação
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LojaFooter />
    </div>
  );
}