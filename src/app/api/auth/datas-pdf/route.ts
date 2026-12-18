import { NextResponse } from "next/server";
import { prisma } from "../../prisma-adapter";
import { SucessAuth } from "@/app/types/auth";
import {z} from "zod";
import { getDatesAction } from "@/app/actions/getDates.actions";

const schema = z.object({
    mes: z.coerce.number().int().min(1).max(12),
    ano: z.coerce.number().int().min(2000).max(2100)
})

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

    const validate = schema.safeParse({
        mes: searchParams.get('mes'),
        ano: searchParams.get('ano')
    })

  if (!validate.success) {
    return NextResponse.json(
      {
        sucess: false,
        error: "Ano ou mês inválido!",
      },
      { status: 400 },
    );
  }
  const {mes, ano} = validate.data
  try {
    const payload = await getDatesAction(mes, ano);

    if (payload && payload.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Nenhuma data encontrada",
        },
        { status: 404 },
      );
    }
    return NextResponse.json(
      {
        sucess: true,
        payload,
      } as SucessAuth,
      { status: 200 },
    );
  } catch (error) {
    console.error("Erro ao buscar datas de PDF:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erro interno ao buscar as datas do PDF",
      },
      { status: 500 },
    );
  }
}
