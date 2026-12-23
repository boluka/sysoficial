import { prisma } from "@/app/api/prisma-adapter";
import { dialogMsg } from "@/app/components/dialog/DialogInfo";
import { SucessAuth } from "@/app/types/auth";
import { FormEquipe } from "@/generated/prisma";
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
      return NextResponse.json({error: "É necessário estar logado"}, {status: 401})
    }
    const limitResponse = await checkRateLimit(getLimiter, `${userId}:${request.nextUrl.pathname}`)
    if(limitResponse){return limitResponse}
    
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
    const returnData = await prisma.formEquipe.findUnique({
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
    console.log("Erro crítico no GET /api/form-equipe", error);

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


const corredorPv1 = zod.strictObject({
  person1: zod.string().max(100),
  person2: zod.string().max(100),
  person3: zod.string().max(100),
  person4: zod.string().max(100)
})
const corredorSchemaPv1 = zod.string().transform((str, ctx) => {
  try {
    return JSON.parse(str);
  } catch (error) {
    ctx.addIssue({code: "custom", message: "JSON Inválido"})
    return zod.NEVER
  }
}).pipe(corredorPv1)

const corredorPv2 = zod.strictObject({
  person1: zod.string().max(100),
  person2: zod.string().max(100),
  person3: zod.string().max(100),
  
})
const corredorSchemaPv2 = zod.string().transform((str, ctx) => {
  try {
    return JSON.parse(str);
  } catch (error) {
    ctx.addIssue({code: "custom", message: "JSON Inválido"})
    return zod.NEVER
  }
}).pipe(corredorPv2)

const dataSchema = zod.strictObject({
  id: zod.literal(0),
  chefeEquipe: zod.string().max(100),
  auxChefe: zod.string().max(100),
  portariaPrinc: zod.string().max(100),
  auxPort1: zod.string().max(100),
  auxPort2: zod.string().max(100),
  passarelaPrinc: zod.string().max(100),
  escolaPadaria: zod.string().max(100),
  trabalhoCrina: zod.string().max(100),
  responsavelPv1: zod.string().max(100),
  corredorPv1: corredorSchemaPv1,
  responsavelPv2: zod.string().max(100),
  corredorPv2: corredorSchemaPv2,
  demaisAux: zod.string().max(1000),
  relatorioId: zod.literal("")
})


const schemaPost = zod.strictObject({
  date: zod.iso.datetime(),
  data: dataSchema
})

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");

    if (!userId) {
      return NextResponse.json({error: "É necessário estar logado"}, {status: 401})
    }
    const limitResponse = await checkRateLimit(postLimiter, `${userId}:${request.nextUrl.pathname}`)
    if(limitResponse){return limitResponse}
    
    const body = await request.json().catch(() => null);
    const parseBody = schemaPost.safeParse(body)
    if (!parseBody.success) {
       console.log(zod.prettifyError(parseBody.error))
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
      data: FormEquipe;
    };
    const dateFormat = date.split("T")[0];

    const { id, relatorioId, corredorPv1, corredorPv2, ...resData } = data;
    const relatorioDia = await prisma.relatorioDoDia.upsert({
      where: { data: dateFormat },
      update: {},
      create: { data: dateFormat },
    });
    await prisma.formEquipe.upsert({
      where: { relatorioId: relatorioDia.id },
      update: {
        corredorPv1: JSON.stringify(corredorPv1),
        corredorPv2: JSON.stringify(corredorPv2),
        ...resData,
      },
      create: {
        corredorPv1: JSON.stringify(corredorPv1),
        corredorPv2: JSON.stringify(corredorPv2),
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
    console.log("Erro crítico no POST /api/form-equipe", error);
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
