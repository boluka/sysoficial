import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import Forms from "./Forms";
import { getDatesAction } from "../actions/getDates.actions";
import checkAdmin from "../actions/checkAdmin.action";
import { $Enums } from "@/generated/prisma";

const date = new Date();
export default async function RelatorioPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  let nickname = "Servidor";
  const data = await getDatesAction(date.getMonth() + 1, date.getFullYear());
  let typeUser: $Enums.Role = $Enums.Role.USER;
  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      const { payload } = await jwtVerify(token, secret);
      nickname = payload.name as string;
      
      if (payload.role === "ADMIN" && payload.id) {
        const checkAdminReturn = await checkAdmin(payload.id as number);
        if(checkAdminReturn && checkAdminReturn.role == $Enums.Role.ADMIN){
          typeUser = $Enums.Role.ADMIN
        }
      }
    } catch (error) {
      console.log(error);
    }
  }
  return <Forms initialNickname={nickname} datas={data} role={typeUser}/>;
}
