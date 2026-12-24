import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import Forms from "./Forms";
import { getDatesAction } from "../actions/getDates.actions";


const date = new Date();
export default async function RelatorioPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  let nickname = "Servidor";
  const data = await getDatesAction(date.getMonth() + 1, date.getFullYear());
  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      const { payload } = await jwtVerify(token, secret);
      nickname = payload.name as string;
      if(payload.role === 'ADMIN'){
          
      }

    } catch (error) {
      console.log(error);
    }
  }
  return <Forms initialNickname={nickname} datas={data} />;
}
