import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// GET /api/produtos (aceita ?busca=... e ?categoria=...)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const busca = searchParams.get('busca')?.trim();
    const categoria = searchParams.get('categoria')?.trim();

    const produtos = await prisma.produto.findMany({
      where: {
        ...(categoria && categoria !== 'Todas' ? { categoria } : {}),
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
    console.error('Erro ao buscar produtos:', error);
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

    if (!body.nome || body.preco === undefined || body.preco === null) {
      return NextResponse.json(
        { erro: 'Nome e preço são obrigatórios.' },
        { status: 400 }
      );
    }

    const novoProduto = await prisma.produto.create({
      data: {
        nome: String(body.nome).trim(),
        principioAtivo: String(body.principioAtivo ?? '').trim(),
        categoria: String(body.categoria ?? 'Medicamentos').trim(),
        preco: Number(body.preco),
        precoAntigo:
          body.precoAntigo !== undefined &&
          body.precoAntigo !== null &&
          body.precoAntigo !== ''
            ? Number(body.precoAntigo)
            : null,
        estoque: Number(body.estoque ?? 0),
        exigeReceita: Boolean(body.exigeReceita),
        tarja: String(body.tarja ?? 'Isento').trim(),
        descricao: String(body.descricao ?? '').trim(),
        imagemUrl: body.imagemUrl ? String(body.imagemUrl).trim() : null,
      },
    });

    return NextResponse.json(novoProduto, { status: 201 });
  } catch (error) {
    console.error('Erro ao cadastrar produto:', error);
    return NextResponse.json(
      { erro: 'Erro ao cadastrar produto.' },
      { status: 400 }
    );
  }
}