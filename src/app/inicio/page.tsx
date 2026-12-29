import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import Forms from "./Forms";
import { getDatesAction } from "../actions/getDates.actions";
import checkAdminAction from "../actions/checkAdmin.action";
import { $Enums, Usuario } from "@/generated/prisma";
import { prisma } from "../api/prisma-adapter";

const date = new Date();

async function getUsers() {
  return await prisma.usuario.findMany({
    orderBy: {
      name: "asc"
    },
  });
}

export default async function RelatorioPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  let nickname = "Servidor";
  const data = await getDatesAction(date.getMonth() + 1, date.getFullYear());
  let typeUser: $Enums.Role = $Enums.Role.USER;
  let users: Usuario[] = []
  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      const { payload } = await jwtVerify(token, secret);
      nickname = payload.name as string;
      
      if (payload.role === "ADMIN" && payload.id) {
        const checkAdminReturn = await checkAdminAction(payload.id as number);
        if(checkAdminReturn && checkAdminReturn.role == $Enums.Role.ADMIN){
          typeUser = $Enums.Role.ADMIN
          users = await getUsers()
        }
      }
    } catch (error) {
      console.log(error);
    }
  }
  return <Forms initialNickname={nickname} datas={data} role={typeUser} users={users}/>;
}
