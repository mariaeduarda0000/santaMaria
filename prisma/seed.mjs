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
      imagemUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAZhG_gVpESP35KQNw9BPDmo2eBGTASJB0ds2JAUMi97aUBWIrB1Yit859aNjUFkHAytMuWLu4uYotKDExYdbtLiS9ZDNMy853QiCkwj4f6a-apZ8Uf6uNh84TvxI04M0YcVC9fhqhcL_HBloc6UyrR5oDuGE8Rl8QIC7qinyrANEaOj5gOmxYTpytOcw6SNLiMwn1g1xcUQABH_hEKusH2kc_nUCEyEq2APzl0LktM',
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
      imagemUrl:
        'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS02KdzxIl30REda5aR0_YD-C7a9OID_eigYKfNyozC14-97BToChDuZCXSDfaTP9a5-LAosEA1U6jqI6jzj7zceQXuGoPokR_zSoPquqbnwm-oaj5Uw4cZbg',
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
      imagemUrl:
        'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS3qNBGo0H6jXqhzq1_-22QwIPLkEq-iWfkjGAN5N9Rg4jd9oz0jmy0pKfKa6uo1d1bhcajQXaW1bjF2q8W91Ts34oXfxACCqM-UYwxhfMexv37mVTUcNXPaoo',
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
      imagemUrl:
        'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRobpf34080Np1ovN8mjQANAbgcyczMKcpddl2LYhiKKafuzf6bclQEaU2HLaiLsfcR_m1qfbZ2QWoHs__q6m9MkxBqEvVV3FCVAtoqM_bEnXAuH_1dcDzvVg',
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
      imagemUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA042VeIxyLIo_P8djBfTeign0t890Y8G-E-vGCefcpESDiPVNdPSh2WcLlOrz4z8y929ppkXdRNgsu998Pl3IgeorVCPNOEyVZnNATqSAX7_L7Vf82az414U982duIwDtIZ6zqam9TjajpHrjqX1FQ6j3BdVhorcM9vY6KV45veeSoR_C0GMEAI7lWb6V3SdDZrp88-nISVKclEQqRCWxDN6CRQCrLHdnnFHd9ZCJI',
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
      imagemUrl:
        'https://cdn.ultrafarma.com.br/static/mockups/2026/sem-retencao/generico/tarja-vermelha/MOCKUP_G_TV_CAPSULA.png',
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
      imagemUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCDpv_P8uo4xRJP9WkqcJAMtV1VzbuKrS4vYrsniznPbjVsPR7nCkaeIyTaMMWvG6o8eQNC7w6sjsnGsGoVFhCfzcvxoC55eYpPRDQsawqIWuDx4V4Z1_ok-8J6qn8KnrOz0ISt1ukMKzo4pyI0vHl3glmx8cXA7Ms5AP_2py58nqEaCxrWD6GHCnL2sBdGo6PqdevPf_CguRUGAPIKqyrGk_L9nhnFITJsWBshSnf4',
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
      imagemUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAKjsg0Wcqy_lueDpiTL9oRCzTPVPU7dO5Od0jRprCwNnZVWjINwmYLwZs3V7CR1chvI7GQCABwrK40Qri5WGPb21yjo0t6zMd3CXCCBBIUWSplhL0uaYSGxrBh4JxEwlorp3zBBzvMFe6XuH9fHaw-3HyVxbwM5Ao-GXthEjHjICdSBkAKQrPdesgvXwe3uHHjYRE1EKIlYOwWPA3hekFhgNw1oeL87BbAvZuL1AjY',
    },
    {
      nome: 'Repoflor 200mg - 12 Cápsulas',
      principioAtivo: 'Saccharomyces boulardii',
      categoria: 'Medicamentos',
      preco: 34.9,
      precoAntigo: 42.9,
      estoque: 75,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Probiótico indicado como auxiliar na restauração da flora intestinal.',
      imagemUrl:
        'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSAJht2ezbFNuOHFnjSx3Ow870uFvan-17ET1MtILo3RYezBuukBgdgnPEi7uEI85kEZP3a5SepxHV9DdrCrO8zhE_DxGsy',
    },
    {
      nome: 'Benegrip - 20 Comprimidos Revestidos',
      principioAtivo: 'Dipirona + Clorfeniramina + Cafeína',
      categoria: 'Medicamentos',
      preco: 24.9,
      precoAntigo: 31.5,
      estoque: 140,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Indicado para alívio dos sintomas de gripes e resfriados.',
      imagemUrl:
        'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS6swcK-7w48CZyGxr2wpPSM2SlU6e5IdRAW10-wH4stClTCVHYGchx8zES8rw6Cyeipkj0fs7-jEKZZk52TSe7lUTsNPV1Jw',
    },
    {
      nome: 'Dorflex - 36 Comprimidos',
      principioAtivo: 'Dipirona + Orfenadrina + Cafeína',
      categoria: 'Medicamentos',
      preco: 21.9,
      precoAntigo: 27.9,
      estoque: 180,
      exigeReceita: false,
      tarja: 'Isento',
      descricao: 'Analgésico e relaxante muscular para dores musculares e de cabeça tensionais.',
      imagemUrl:
        'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT3l62XdtbgDwjhCYI6Wg9MFMwv9MiF1mlV-xQH0-oFwnfZ-hzX0BSwv1ixHQpeI5RF1fsl1eipRP9Il3wmwQB2sRLLgxgMdT2YbaQY2T2t8WBBjOClfT1ASQ',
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