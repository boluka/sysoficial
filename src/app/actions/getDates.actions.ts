'use server'
import { prisma } from "../../../prisma/prisma";
import zod from "zod"

const schemaGet = zod.strictObject({
  mes: zod.int().min(0).max(12),
  ano: zod.int().min(2000).max(2100)
})

export async function getDatesAction(mes: number, ano: number) {
  const validate = schemaGet.safeParse({mes, ano})
  if(!validate.success){
    return null;
  }
  const mesFormatado = String(validate.data.mes).padStart(2, "0");
  try {
    const arr = await prisma.relatorioDoDia.findMany({
      where: {
        data: { startsWith: `${validate.data.ano}-${mesFormatado}` },
      },
      select: { data: true, id: true },
      orderBy: { data: "desc" },
    });
    return arr.map((e) => {
      return {data: new Date(e.data).toLocaleDateString('pt-BR', {timeZone: 'UTC'}), id:e.id}
    })
    
  } catch (error) {
    console.log(error);
    return null;
  }
}