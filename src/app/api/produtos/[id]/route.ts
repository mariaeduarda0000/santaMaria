import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// GET /api/produtos/:id
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const produtoId = Number(id);

    if (Number.isNaN(produtoId)) {
      return NextResponse.json({ erro: 'ID inválido.' }, { status: 400 });
    }

    const produto = await prisma.produto.findUnique({
      where: { id: produtoId },
    });

    if (!produto) {
      return NextResponse.json(
        { erro: 'Produto não encontrado.' },
        { status: 404 }
      );
    }

    return NextResponse.json(produto);
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    return NextResponse.json(
      { erro: 'Erro ao buscar produto.' },
      { status: 500 }
    );
  }
}

// PUT /api/produtos/:id (atualizar produto no Admin)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const produtoId = Number(id);

    if (Number.isNaN(produtoId)) {
      return NextResponse.json({ erro: 'ID inválido.' }, { status: 400 });
    }

    const body = await request.json();

    const atualizado = await prisma.produto.update({
      where: { id: produtoId },
      data: {
        ...(body.nome !== undefined ? { nome: String(body.nome).trim() } : {}),
        ...(body.principioAtivo !== undefined
          ? { principioAtivo: String(body.principioAtivo).trim() }
          : {}),
        ...(body.categoria !== undefined
          ? { categoria: String(body.categoria).trim() }
          : {}),
        ...(body.preco !== undefined ? { preco: Number(body.preco) } : {}),
        ...(body.precoAntigo !== undefined
          ? {
              precoAntigo:
                body.precoAntigo === null || body.precoAntigo === ''
                  ? null
                  : Number(body.precoAntigo),
            }
          : {}),
        ...(body.estoque !== undefined
          ? { estoque: Number(body.estoque) }
          : {}),
        ...(body.exigeReceita !== undefined
          ? { exigeReceita: Boolean(body.exigeReceita) }
          : {}),
        ...(body.tarja !== undefined
          ? { tarja: String(body.tarja).trim() }
          : {}),
        ...(body.descricao !== undefined
          ? { descricao: String(body.descricao).trim() }
          : {}),
        ...(body.imagemUrl !== undefined
          ? {
              imagemUrl: body.imagemUrl ? String(body.imagemUrl).trim() : null,
            }
          : {}),
      },
    });

    return NextResponse.json(atualizado);
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    return NextResponse.json(
      { erro: 'Erro ao atualizar produto.' },
      { status: 400 }
    );
  }
}

// DELETE /api/produtos/:id (remover produto no Admin)
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const produtoId = Number(id);

    if (Number.isNaN(produtoId)) {
      return NextResponse.json({ erro: 'ID inválido.' }, { status: 400 });
    }

    await prisma.itemPedido.deleteMany({
      where: { produtoId },
    });

    await prisma.produto.delete({
      where: { id: produtoId },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    return NextResponse.json(
      { erro: 'Erro ao deletar produto.' },
      { status: 400 }
    );
  }
}