"use server";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import checkAdminAction from "./checkAdmin.action";
import { $Enums, Prisma } from "@/generated/prisma";
import { usuarioSchemaServer } from "../schemas/Usuario";
import { postRegisterUser } from "../utils/RateLimiter";
import { hash } from "bcrypt-ts";
import { prisma } from "../api/prisma-adapter";
import { revalidatePath } from "next/cache";

export async function createUserAction(dados: unknown) {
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

    await postRegisterUser.consume(`create-user:${payload.id}`).catch(() => {
      throw new Error(
        "Muitas tentativas ao criar um usuário. Aguarde um minuto.",
      );
    });
    const dadosParse = usuarioSchemaServer.safeParse(dados);
    if (!dadosParse.success) {
      throw new Error("Dados inválidos!");
    }

    const checkAdminReturn = await checkAdminAction(Number(payload.id));
    if (!checkAdminReturn || checkAdminReturn.role !== $Enums.Role.ADMIN) {
      throw new Error("Permissão negada no banco de dados");
    }

    const hashPass = await hash(dadosParse.data.password, 10);
    const { name, user, administrador, matricula } = dadosParse.data;

    // Logo antes do prisma.usuario.create:
    const existingUser = await prisma.usuario.findFirst({
      where: {
        OR: [...(matricula ? [{ enrollment: matricula }] : []), { user: user }],
      },
      select: {
        enrollment: true,
        user: true,
      },
    });

    if (existingUser) {
      if (existingUser.enrollment === matricula) {
        throw new Error("Já existe um usuário cadastrado com esta matrícula.");
      }
      if (existingUser.user === user) {
        throw new Error("Este nome de login já está em uso.");
      }
    }
    await prisma.usuario.create({
      data: {
        name,
        user,
        role: administrador ? "ADMIN" : "USER",
        password: hashPass,
        enrollment: matricula,
        status: "ATIVO",
      },
    });
    revalidatePath("/inicio")
    return { success: true, message: "Usuário criado com sucesso!" };
  } catch (error) {
    console.error("Erro em createUserAction:", error);

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      console.log(
        (error instanceof Prisma.PrismaClientKnownRequestError) + " Objeto",
      );
      const target = error.meta?.target as string[] | undefined;
      if (target?.includes("enrollment")) {
        return {
          success: false,
          error: "Já existe um usuário cadastrado com esta matrícula.",
        };
      }

      if (target?.includes("user")) {
        return {
          success: false,
          error: "Este nome de login já está em uso.",
        };
      }
    }
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return {
      success: false,
      error: "Erro ao criar um usuário",
    };
  }
}
