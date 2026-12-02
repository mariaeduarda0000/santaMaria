import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/produtos (aceita ?busca=... e ?categoria=...)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const busca = searchParams.get('busca');
    const categoria = searchParams.get('categoria');

    const produtos = await prisma.produto.findMany({
      where: {
        ...(categoria ? { categoria } : {}),
        ...(busca
          ? {
              OR: [
                { nome: { contains: busca } },
                { principioAtivo: { contains: busca } },
              ],
            }
          : {}),
      },
      orderBy: { id: 'asc' },
    });

    return NextResponse.json(produtos);
  } catch (error) {
    return NextResponse.json(
      { erro: 'Erro ao buscar produtos.' },
      { status: 500 }
    );
  }
}

// POST /api/produtos (usado pelo Painel Admin para cadastrar)
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const novoProduto = await prisma.produto.create({
      data: {
        nome: body.nome,
        principioAtivo: body.principioAtivo,
        categoria: body.categoria,
        preco: Number(body.preco),
        precoAntigo: body.precoAntigo ? Number(body.precoAntigo) : null,
        estoque: Number(body.estoque ?? 0),
        exigeReceita: Boolean(body.exigeReceita),
        tarja: body.tarja ?? 'Isento',
        descricao: body.descricao,
        imagemUrl: body.imagemUrl ?? null,
      },
    });

    return NextResponse.json(novoProduto, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { erro: 'Erro ao cadastrar produto.' },
      { status: 400 }
    );
  }
}