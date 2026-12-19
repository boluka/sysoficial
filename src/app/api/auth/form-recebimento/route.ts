import { prisma } from "@/app/api/prisma-adapter";
import { dialogMsg } from "@/app/components/dialog/DialogInfo";
import { SucessAuth } from "@/app/types/auth";
import { FormRecebimento } from "@/generated/prisma";
import { PrismaClientKnownRequestError } from "@/generated/prisma/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import prismaError from "../../PrismaError";
import * as zod from "zod";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const dataParam = searchParams.get("date");

    if (!dataParam) {
      return NextResponse.json(
        {
          sucess: false,
          error: "A data é obrigatória para a busca",
        },
        { status: 400 },
      );
    }
    const data = dataParam.split("T")[0];
    const relatorioDia = await prisma.relatorioDoDia.findUnique({
      where: { data },
    });
    if (!relatorioDia) {
      return NextResponse.json(
        {
          sucess: false,
          error: "Relatório do dia não encontrado" as dialogMsg,
        } as SucessAuth,
        { status: 404 },
      );
    }
    const returnData = await prisma.formRecebimento.findUnique({
      where: { relatorioId: relatorioDia.id },
    });
    if (!returnData) {
      return NextResponse.json(
        {
          sucess: false,
          error: "Dados não encontrados!" as dialogMsg,
        } as SucessAuth,
        { status: 404 },
      );
    }
    return NextResponse.json(
      { sucess: true, payload: returnData } as SucessAuth,
      { status: 200 },
    );
  } catch (error) {
    console.log("Erro crítico no GET /api/form-recebimento", error);

    if (error instanceof PrismaClientKnownRequestError) {
      return NextResponse.json(
        {
          sucess: false,
          error: prismaError(error),
        } as SucessAuth,
        { status: 400 },
      );
    }
    return NextResponse.json(
      {
        sucess: false,
        error: "Erro interno de servidor" as dialogMsg,
      } as SucessAuth,
      { status: 500 },
    );
  }
}
const dataSchema = zod.strictObject({
  id: zod.string().length(0),
    relatorioId: zod.string().length(0),
    plantao: zod.string().max(15),
    chefeReceb: zod.string().max(50),
    chefeEntrega: zod.string().max(50),
    chefeAuxiliar: zod.string().max(50),
    efetivoCarc: zod.coerce.number().int().max(25000),
    transitoCarc: zod.coerce.number().int().max(3000),
    mat_carga: zod.string().max(1000),
    mat_belico: zod.string().max(1000),
})

const schema = zod.strictObject({
  date: zod.iso.datetime(),
  data: dataSchema
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parse = schema.safeParse(body);
    if (!parse.success) {
      return NextResponse.json(
        {
          sucess: false,
          error: "Dados ou data de envio inválidos!",
        } as SucessAuth,
        { status: 400 },
      );
    }
    const { date, data } = parse.data as {
      date: string;
      data: FormRecebimento;
    };
    const dateFormat = date.split("T")[0];

    const { id, relatorioId, ...resData } = data;
    const relatorioDia = await prisma.relatorioDoDia.upsert({
      where: { data: dateFormat },
      update: {},
      create: { data: dateFormat },
    });
    await prisma.formRecebimento.upsert({
      where: { relatorioId: relatorioDia.id },
      update: { ...resData },
      create: {
        ...resData,
        relatorioId: relatorioDia.id,
      },
    });
    return NextResponse.json(
      {
        sucess: true,
        message: "Formulário salvo com sucesso",
      } as SucessAuth,
      { status: 201 },
    );
  } catch (error) {
    console.log("Erro crítico no POST /api/form-recebimento", error);
    if (error instanceof PrismaClientKnownRequestError) {
      return NextResponse.json(
        {
          sucess: false,
          error: prismaError(error),
        } as SucessAuth,
        { status: 400 },
      );
    }
    return NextResponse.json(
      {
        sucess: false,
        error: "Erro interno de servidor" as dialogMsg,
      } as SucessAuth,
      { status: 500 },
    );
  }
}
