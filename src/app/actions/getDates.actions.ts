'use server'
import { prisma } from "../../../prisma/prisma";


export async function getDatesAction(mes: number, ano: number) {
  const mesFormatado = String(mes).padStart(2, "0");
  try {
    const arr = await prisma.relatorioDoDia.findMany({
      where: {
        data: { startsWith: `${ano}-${mesFormatado}` },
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