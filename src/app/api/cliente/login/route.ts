import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { prisma } from '@/lib/prisma';

function hashSenha(senha: string) {
  return createHash('sha256').update(senha).digest('hex');
}

function formatarCpf(valor: string) {
  const digitos = valor.replace(/\D/g, '');
  if (digitos.length === 11) {
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
  return valor.trim();
}

export async function POST(request: Request) {
  try {
    const { identificador, senha } = await request.json();

    if (!identificador || !senha) {
      return NextResponse.json(
        { erro: 'Informe CPF ou e-mail e a senha.' },
        { status: 400 }
      );
    }

    const raw = String(identificador).trim();
    const cpfFormatado = formatarCpf(raw);

    const cliente = await prisma.cliente.findFirst({
      where: {
        OR: [
          { email: raw.toLowerCase() },
          { cpf: raw },
          { cpf: cpfFormatado },
        ],
      },
    });

    if (!cliente || cliente.senha !== hashSenha(String(senha))) {
      return NextResponse.json(
        { erro: 'CPF/e-mail ou senha inválidos.' },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      ok: true,
      cliente: {
        id: cliente.id,
        nome: cliente.nome,
        email: cliente.email,
        cpf: cliente.cpf,
        telefone: cliente.telefone,
        endereco: cliente.endereco,
      },
    });

    response.cookies.set(
      'cliente_sessao',
      JSON.stringify({ id: cliente.id, nome: cliente.nome }),
      { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 }
    );

    return response;
  } catch {
    return NextResponse.json(
      { erro: 'Erro interno ao fazer login.' },
      { status: 500 }
    );
  }
}