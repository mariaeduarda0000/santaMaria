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
    const { nome, cpf, telefone, email, senha } = await request.json();

    if (!nome || !cpf || !email || !senha) {
      return NextResponse.json(
        { erro: 'Preencha nome, CPF, e-mail e senha.' },
        { status: 400 }
      );
    }

    const emailNormalizado = String(email).trim().toLowerCase();
    const cpfNormalizado = formatarCpf(String(cpf));

    const existente = await prisma.cliente.findFirst({
      where: {
        OR: [{ email: emailNormalizado }, { cpf: cpfNormalizado }],
      },
    });

    if (existente) {
      return NextResponse.json(
        { erro: 'Já existe uma conta cadastrada com este CPF ou e-mail.' },
        { status: 409 }
      );
    }

    const novo = await prisma.cliente.create({
      data: {
        nome: String(nome).trim(),
        cpf: cpfNormalizado,
        telefone: telefone ? String(telefone).trim() : null,
        email: emailNormalizado,
        senha: hashSenha(String(senha)),
      },
    });

    const response = NextResponse.json(
      {
        ok: true,
        cliente: {
          id: novo.id,
          nome: novo.nome,
          email: novo.email,
          cpf: novo.cpf,
          telefone: novo.telefone,
          endereco: novo.endereco,
        },
      },
      { status: 201 }
    );

    response.cookies.set(
      'cliente_sessao',
      JSON.stringify({ id: novo.id, nome: novo.nome }),
      { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 }
    );

    return response;
  } catch {
    return NextResponse.json(
      { erro: 'Erro interno ao realizar cadastro.' },
      { status: 500 }
    );
  }
}