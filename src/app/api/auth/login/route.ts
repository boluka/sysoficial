import { NextResponse } from "next/server";
import { prisma } from "@/app/api/prisma-adapter";
import { compare } from "bcrypt-ts";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import * as z from "zod";
import { loginLimiter } from "@/app/utils/RateLimiter";

const schema = z.strictObject({
  user: z.string().min(2).max(100).trim(),
  password: z.string().min(8).max(255),
});

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "127.0.0.1";

    try {
      await loginLimiter.consume(ip);
    } catch (rateLimiterRes: unknown) {
      const res = rateLimiterRes as { msBeforeNext?: number };
      const retryAfter = Math.ceil((res.msBeforeNext ?? 60000) / 1000);

      return NextResponse.json(
        { erro: `Muitas tentativas. Tente novamente em ${retryAfter}s.` },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
          },
        },
      );
    }

    const rawSecret = process.env.JWT_SECRET;
    if (!rawSecret || !(rawSecret.length >= 32)) {
      throw new Error(
        "Variável de ambiente JWT_SECRET não definida ou menor que 32 caracteres.",
      );
    }
    const secret = new TextEncoder().encode(rawSecret);

    const bodyObject = await request.json().catch(() => null);
    const parse = schema.safeParse(bodyObject);
    if (!parse.success) {
      return NextResponse.json({ erro: "Dados invalidos!" }, { status: 400 });
    }
    const { user, password } = parse.data;

    if (!user || !password) {
      return NextResponse.json(
        { erro: "É necessário informar usuário ou senha!" },
        { status: 400 },
      );
    }

    const userLogin = await prisma.usuario.findUnique({
      where: {
        user: user,
      },
    });
    if (!userLogin) {
      return NextResponse.json(
        { erro: "Usuário e/ou senha incorreto!" },
        { status: 401 },
      );
    }
    const passwordMatch = await compare(password, userLogin.password);

    if (!passwordMatch) {
      return NextResponse.json(
        { erro: "Usuário e/ou senha incorreto!" },
        { status: 401 },
      );
    }
    const { id, name, role } = userLogin;
    const payload = { id, name, role };

    const token = await new SignJWT(payload)
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(secret);

    const cookieStore = await cookies();
    cookieStore.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60,
      path: "/",
    });

    return NextResponse.json({
      sucess: true,
      status: 200,
      ...payload,
    });
  } catch (error) {
    console.error("Erro na rota de login:", error);

    return NextResponse.json(
      { erro: "Erro interno de servidor" },
      { status: 500 },
    );
  }
}
