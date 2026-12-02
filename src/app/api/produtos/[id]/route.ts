import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/produtos/:id
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const produto = await prisma.produto.findUnique({
      where: { id: Number(id) },
    });

    if (!produto) {
      return NextResponse.json(
        { erro: 'Produto não encontrado.' },
        { status: 404 }
      );
    }

    return NextResponse.json(produto);
  } catch (error) {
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
    const body = await request.json();

    const atualizado = await prisma.produto.update({
      where: { id: Number(id) },
      data: body,
    });

    return NextResponse.json(atualizado);
  } catch (error) {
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
    await prisma.produto.delete({
      where: { id: Number(id) },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json(
      { erro: 'Erro ao deletar produto.' },
      { status: 400 }
    );
  }
}