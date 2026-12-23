import { prisma } from "@/app/api/prisma-adapter";
import { dialogMsg } from "@/app/components/dialog/DialogInfo";
import { SucessAuth } from "@/app/types/auth";
import { FormRevezamento } from "@/generated/prisma";
import {
  InputJsonValue,
  PrismaClientKnownRequestError,
} from "@/generated/prisma/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import prismaError from "../../PrismaError";
import * as zod from "zod";
import checkRateLimit from "@/app/helpers/CheckRateLimit";
import { getLimiter, postLimiter } from "@/app/utils/RateLimiter";

const schemaGet = zod.strictObject({
  date: zod.iso.date(),
});

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");

    if (!userId) {
      return NextResponse.json(
        { error: "É necessário estar logado" },
        { status: 401 },
      );
    }
    const limitResponse = await checkRateLimit(
      getLimiter,
      `${userId}:${request.nextUrl.pathname}`,
    );
    if (limitResponse) {
      return limitResponse;
    }

    const { searchParams } = new URL(request.url);
    const dataParam = schemaGet.safeParse({ date: searchParams.get("date") });

    if (!dataParam.success) {
      return NextResponse.json(
        {
          sucess: false,
          error: "Data inexistente ou inválida",
        },
        { status: 400 },
      );
    }
    const data = dataParam.data.date;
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
    const returnData = await prisma.formRevezamento.findUnique({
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
    console.log("Erro crítico no GET /api/form-revezamento", error);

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
const turno = zod.strictObject({
  portaria: zod.string().max(100),
  horario: zod.string().max(100),
  pavilhaoUm: zod.string().max(100),
  pavilhaoDois: zod.string().max(100),
  monitoramento: zod.string().max(100),
  ronda: zod.string().max(100),
  rondaAlternadaMonitor: zod.coerce.boolean(),
});
const objectArmamento = zod
  .string()
  .transform((str, ctx) => {
    try {
      return JSON.parse(str);
    } catch {
      ctx.addIssue({ code: "custom", message: "JSON inválido" });
      return zod.NEVER;
    }
  })
  .pipe(turno);

const dataSchema = zod.strictObject({
  id: zod.literal(0),
  relatorioId: zod.literal(""),
  primeiro_turno: objectArmamento,
  segundo_turno: objectArmamento,
  terceiro_turno: objectArmamento,
  quarto_turno: objectArmamento,
});

const schemaPost = zod.strictObject({
  date: zod.iso.datetime(),
  data: dataSchema,
});

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");

    if (!userId) {
      return NextResponse.json(
        { error: "É necessário estar logado" },
        { status: 401 },
      );
    }
    const limitResponse = await checkRateLimit(
      postLimiter,
      `${userId}:${request.nextUrl.pathname}`,
    );
    if (limitResponse) {
      return limitResponse;
    }

    const body = await request.json().catch(() => null);
    const parseBody = schemaPost.safeParse(body);
    if (!parseBody.success) {
      console.log(zod.prettifyError(parseBody.error));
      console.log(body);
      return NextResponse.json(
        {
          sucess: false,
          error: "Dados ou data de envio inválidos!",
        } as SucessAuth,
        { status: 400 },
      );
    }
    const { date, data } = parseBody.data as {
      date: string;
      data: FormRevezamento;
    };
    const dateFormat = date.split("T")[0];
    const { primeiro_turno, segundo_turno, terceiro_turno, quarto_turno } =
      data;
    const relatorioDia = await prisma.relatorioDoDia.upsert({
      where: { data: dateFormat },
      update: {},
      create: { data: dateFormat },
    });

    await prisma.formRevezamento.upsert({
      where: { relatorioId: relatorioDia.id },

      update: {
        primeiro_turno: JSON.stringify(primeiro_turno),
        segundo_turno: JSON.stringify(segundo_turno),
        terceiro_turno: JSON.stringify(terceiro_turno),
        quarto_turno: JSON.stringify(quarto_turno),
      },

      create: {
        primeiro_turno: JSON.stringify(primeiro_turno),
        segundo_turno: JSON.stringify(segundo_turno),
        terceiro_turno: JSON.stringify(terceiro_turno),
        quarto_turno: JSON.stringify(quarto_turno),
        relatorioId: relatorioDia.id,
      },
    });
    return NextResponse.json(
      {
        sucess: true,
        message: "Formulário de armamento salvo com sucesso",
      } as SucessAuth,
      { status: 201 },
    );
  } catch (error) {
    console.log("Erro crítico no POST /api/form-revezamento", error);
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
