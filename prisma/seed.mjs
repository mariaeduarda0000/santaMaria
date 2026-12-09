import { PrismaClient } from '@prisma/client';
import { createHash } from 'node:crypto';

const prisma = new PrismaClient();

function hashSenha(senha) {
  return createHash('sha256').update(senha).digest('hex');
}

async function main() {
  console.log('Limpando dados anteriores...');
  await prisma.itemPedido.deleteMany();
  await prisma.pedido.deleteMany();
  await prisma.manipulacao.deleteMany();
  await prisma.produto.deleteMany();
  await prisma.cliente.deleteMany();
  await prisma.farmaceutico.deleteMany();

  // 1. Farmacêuticos (senha padrão de teste: 123456)
  const farmaceutico1 = await prisma.farmaceutico.create({
    data: {
      nome: 'Dr. Carlos Eduardo Mendes',
      email: 'carlos@santamaria.com.br',
      crf: 'CRF-SP 48291',
      senha: hashSenha('123456'),
      cargo: 'Farmacêutico Responsável',
    },
  });

  await prisma.farmaceutico.create({
    data: {
      nome: 'Dra. Ana Paula Oliveira',
      email: 'ana@santamaria.com.br',
      crf: 'CRF-SP 51904',
      senha: hashSenha('123456'),
      cargo: 'Farmacêutica de Manipulação',
    },
  });

  // 2. Clientes (senha padrão de teste: 123456)
  const cliente1 = await prisma.cliente.create({
    data: {
      nome: 'Maria da Silva',
      email: 'maria@exemplo.com',
      senha: hashSenha('123456'),
      cpf: '123.456.789-00',
      telefone: '(14) 99999-1111',
      endereco: 'Rua das Flores, 240 - Centro',
    },
  });

  const cliente2 = await prisma.cliente.create({
    data: {
      nome: 'João Pedro Almeida',
      email: 'joao@exemplo.com',
      senha: hashSenha('123456'),
      cpf: '987.654.321-11',
      telefone: '(14) 99888-2222',
      endereco: 'Av. Brasil, 890 - Jardim Paulista',
    },
  });

  // 3. Medicamentos / Produtos
  const medicamentosData = [
    {
      nome: 'Dipirona Monoidratada 500mg - 20 Comprimidos',
      principioAtivo: 'Dipirona Sódica',
      categoria: 'Medicamentos',
      preco: 7.99,
      precoAntigo: 13.9,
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
      preco: 11.4,
      precoAntigo: 15.0,
      estoque: 120,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Indicado para redução da febre e alívio de dores leves a moderadas.',
      imagemUrl: '/produtos/paracetamol.png',
    },
    {
      nome: 'Ibuprofeno 600mg - 20 Comprimidos',
      principioAtivo: 'Ibuprofeno',
      categoria: 'Medicamentos',
      preco: 14.9,
      precoAntigo: 19.9,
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
      preco: 26.5,
      precoAntigo: 32.0,
      estoque: 60,
      exigeReceita: true,
      tarja: 'Vermelha',
      descricao: 'Antibiótico de amplo espectro com retenção de receita.',
      imagemUrl: '/produtos/amoxicilina.png',
    },
    {
      nome: 'Losartana Potássica 50mg - 30 Comprimidos',
      principioAtivo: 'Losartana Potássica',
      categoria: 'Uso Contínuo',
      preco: 11.99,
      precoAntigo: 18.5,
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
      preco: 15.9,
      precoAntigo: 21.0,
      estoque: 110,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Tratamento de úlceras gástricas e refluxo gastroesofágico.',
      imagemUrl: '/produtos/omeprazol.png',
    },
    {
      nome: 'Vitamina C 1g + Zinco Efervescente - 30 Comprimidos',
      principioAtivo: 'Ácido Ascórbico + Zinco',
      categoria: 'Vitaminas',
      preco: 27.9,
      precoAntigo: 34.9,
      estoque: 95,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Suplemento vitamínico auxiliar do sistema imunológico.',
      imagemUrl: '/produtos/vitamina-c.png',
    },
    {
      nome: 'Protetor Solar Facial FPS 70 Toque Seco - 50g',
      principioAtivo: 'Filtros UVA/UVB',
      categoria: 'Dermocosméticos',
      preco: 67.4,
      precoAntigo: 89.9,
      estoque: 40,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Alta proteção solar dermatológica com controle de oleosidade.',
      imagemUrl: '/produtos/protetor.png',
    },
  ];

  const produtosCriados = [];
  for (const med of medicamentosData) {
    const criado = await prisma.produto.create({ data: med });
    produtosCriados.push(criado);
  }

  // 4. Manipulações
  await prisma.manipulacao.createMany({
    data: [
      {
        protocolo: 'MAN-100201',
        nomeCliente: cliente1.nome,
        whatsapp: cliente1.telefone || '(14) 99999-1111',
        email: cliente1.email,
        tipoFormula: 'Creme / Gel Dermatológico',
        observacoes: 'Sérum com Vitamina C 10% + Ácido Hialurônico 30ml',
        arquivoNome: 'receita-dermato-maria.pdf',
        status: 'EM_PRODUCAO',
        valorEstimado: 89.9,
        clienteId: cliente1.id,
        farmaceuticoId: farmaceutico1.id,
      },
      {
        protocolo: 'MAN-100202',
        nomeCliente: cliente2.nome,
        whatsapp: cliente2.telefone || '(14) 99888-2222',
        email: cliente2.email,
        tipoFormula: 'Suplementação / Vitaminas',
        observacoes: 'Magnésio Dimalato 300mg - 60 cápsulas vegetais',
        arquivoNome: 'prescricao-nutri-joao.jpg',
        status: 'AGUARDANDO_ORCAMENTO',
        valorEstimado: 64.5,
        clienteId: cliente2.id,
        farmaceuticoId: farmaceutico1.id,
      },
    ],
  });

  // 5. Pedido de exemplo
  await prisma.pedido.create({
    data: {
      clienteId: cliente1.id,
      status: 'CONCLUIDO',
      total: 43.88,
      formaPagto: 'PIX',
      itens: {
        create: [
          {
            produtoId: produtosCriados[0].id,
            quantidade: 2,
            precoUnitario: produtosCriados[0].preco,
          },
          {
            produtoId: produtosCriados[6].id,
            quantidade: 1,
            precoUnitario: produtosCriados[6].preco,
          },
        ],
      },
    },
  });

  console.log('Banco povoado com sucesso!');
  console.log('Login Farmacêutico teste -> carlos@santamaria.com.br | Senha: 123456');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });