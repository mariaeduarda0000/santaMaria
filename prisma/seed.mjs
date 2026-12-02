import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando povoamento do banco de dados...');

  await prisma.itemPedido.deleteMany();
  await prisma.pedido.deleteMany();
  await prisma.produto.deleteMany();

  const medicamentos = [
    {
      nome: 'Dipirona Monoidratada 500mg - 20 Comprimidos',
      principioAtivo: 'Dipirona Sódica',
      categoria: 'Medicamentos',
      preco: 8.90,
      precoAntigo: 12.50,
      estoque: 150,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Analgésico e antitérmico indicado para alívio de dores e febre.',
      imagemUrl: '/produtos/dipirona.png',
    },
    {
      nome: 'Paracetamol 750mg - 20 Comprimidos',
      principioAtivo: 'Paracetamol',
      categoria: 'Medicamentos',
      preco: 11.40,
      precoAntigo: 15.00,
      estoque: 120,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Indicado para redução da febre e alívio temporário de dores leves a moderadas.',
      imagemUrl: '/produtos/paracetamol.png',
    },
    {
      nome: 'Ibuprofeno 600mg - 20 Comprimidos',
      principioAtivo: 'Ibuprofeno',
      categoria: 'Medicamentos',
      preco: 14.90,
      precoAntigo: 19.90,
      estoque: 85,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Anti-inflamatório, analgésico e antitérmico.',
      imagemUrl: '/produtos/ibuprofeno.png',
    },
    {
      nome: 'Amoxicilina 500mg - 21 Cápsulas',
      principioAtivo: 'Amoxicilina Tri-hidratada',
      categoria: 'Medicamentos',
      preco: 26.50,
      precoAntigo: 32.00,
      estoque: 60,
      exigeReceita: true,
      tarja: 'Vermelha',
      descricao: 'Antibiótico de amplo espectro. Venda sob prescrição médica com retenção de receita.',
      imagemUrl: '/produtos/amoxicilina.png',
    },
    {
      nome: 'Losartana Potássica 50mg - 30 Comprimidos',
      principioAtivo: 'Losartana Potássica',
      categoria: 'Uso Contínuo',
      preco: 12.90,
      precoAntigo: 18.00,
      estoque: 200,
      exigeReceita: true,
      tarja: 'Vermelha',
      descricao: 'Indicado para o tratamento da hipertensão arterial.',
      imagemUrl: '/produtos/losartana.png',
    },
    {
      nome: 'Omeprazol 20mg - 28 Cápsulas',
      principioAtivo: 'Omeprazol',
      categoria: 'Medicamentos',
      preco: 15.90,
      precoAntigo: 21.00,
      estoque: 110,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Indicado para tratar úlceras gástricas, duodenais e refluxo gastroesofágico.',
      imagemUrl: '/produtos/omeprazol.png',
    },
    {
      nome: 'Vitamina C 1g Efervescente - 10 Comprimidos',
      principioAtivo: 'Ácido Ascórbico',
      categoria: 'Vitaminas',
      preco: 19.90,
      precoAntigo: 24.90,
      estoque: 95,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Suplemento vitamínico auxiliar do sistema imunológico.',
      imagemUrl: '/produtos/vitamina-c.png',
    },
    {
      nome: 'Protetor Solar Facial FPS 60 - 50g',
      principioAtivo: 'Filtros UVA/UVB',
      categoria: 'Dermocosméticos',
      preco: 64.90,
      precoAntigo: 79.90,
      estoque: 40,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Alta proteção solar com toque seco e controle de oleosidade.',
      imagemUrl: '/produtos/protetor.png',
    },
  ];

  for (const med of medicamentos) {
    await prisma.produto.create({ data: med });
  }

  console.log(`${medicamentos.length} medicamentos cadastrados com sucesso!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });   