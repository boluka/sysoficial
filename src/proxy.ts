// src/middleware.ts
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PULIC_APIs = ["/api/auth/login", "/api/auth/register", "/api/auth/logout"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PULIC_APIs.includes(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    if (!token && pathname.startsWith("/api")) {
      return NextResponse.json(
        { error: "É necessário estar logado" },
        { status: 401 },
      );
    }
    if(pathname.startsWith('/inicio') || pathname.startsWith('/relatorio')){
        return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next()
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    const reqHeaders = new Headers(request.headers);
    
    reqHeaders.delete('x-user-role')
    reqHeaders.delete('x-user-id')
    reqHeaders.set("x-user-id", String(payload.id ?? ""))
    reqHeaders.set("x-user-role", String(payload.role ?? "USER"));
       
    if (pathname === "/") {
    return NextResponse.redirect(new URL("/inicio", request.url));
  }

    return NextResponse.next({
      request: { headers: reqHeaders },
    });
  } catch (error) {
    if(pathname.startsWith('/api')){
      return NextResponse.json({ error: "Token Inválido ou expirado" }, { status: 401 });
    }
    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.delete('auth_token')
    return response
  }
}
export const config = {
  matcher: ["/","/inicio/:path*", "/relatorio/:path*", "/api/:path*"],
};
