"use server"
import { cookies } from "next/headers";
import checkAdminAction from "./checkAdmin.action";
import { jwtVerify } from "jose";
import { deleteUser } from "../utils/RateLimiter";
import * as z from "zod";
import { $Enums } from "@/generated/prisma";
import { prisma } from "../api/prisma-adapter";
import { revalidatePath } from "next/cache";

const idSchema = z.strictObject({ id: z.int().min(0).max(10000), user: z.string().min(3).max(50) });

export async function deleteUserAction(id: number, user: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if (!token) {
      throw new Error("Usuário não autenticado");
    }
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== "ADMIN" || !payload.id) {
      throw new Error("Usuário não tem privilégios para essa ação");
    }

    await deleteUser.consume(`delete-user:${payload.id}`).catch(() => {
      throw new Error(
        "Muitas tentativas ao deletar um usuário. Aguarde um minuto.",
      );
    });
    const parseDados = idSchema.safeParse({ id, user });
    if (!parseDados.success) {
      throw new Error("Dados inválidos!");
    }
    const {id: idData, user: userData } = parseDados.data

    const checkAdminReturn = await checkAdminAction(Number(payload.id));
    if (!checkAdminReturn || checkAdminReturn.role !== $Enums.Role.ADMIN) {
      throw new Error("Permissão negada no banco de dados");
    }
    if(idData === 1 || user === 'admin'){
        throw new Error("Não foi possível excluir o usuário admin");
    }
    
    await prisma.usuario.delete({
      where: { id: parseDados.data.id },
    });
    revalidatePath("/inicio");
    return { success: true, message: "Usuário deletado com sucesso!" };
  } catch (error) {
    console.error("Erro em deleteUserAction:", error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "Erro ao deletar usuário" }
  }
}
