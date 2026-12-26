"use server";

import { prisma } from "../../../prisma/prisma";
import { ReportPayload } from "../types/form";
import zod from "zod";

const schemaGet = zod.strictObject({date: zod.iso.date()});

export async function generatePDFAction(data: string) {
  
  const validate = schemaGet.safeParse({date: data});
  if (!validate.success) {
    return null;
  }
  try {
    const forms = await prisma.relatorioDoDia.findUnique({
      where: {
        data: validate.data.date,
      },
      include: {
        formArmamento: true,
        formAssinatura: true,
        formTrocas: true,
        formHe: true,
        formSigo: true,
        formSaidaPresos: true,
        formRotinaDiaria: true,
        formRevezamento: true,
        formRecebimento: true,
        formPedidoSeguro: true,
        formMudancaCelaOperacional: true,
        formInclusaoRetorno: true,
        formExpediente: true,
        formEscoltaPresos: true,
        formEscoltaNaoRealizada: true,
        formEquipe: true,
        formEntradaPresos: true,
        formEncerramento: true,
        formDadosFinais: true,
      },
    });
    return { payload: forms } as ReportPayload;
  } catch (error) {
    console.log(error);
    return null;
  }
}
