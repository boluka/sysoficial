import { prisma } from "../api/prisma-adapter";

export default async function checkAdminAction(id: number) {
    if (!id || typeof id !== "number") return null;
    return await prisma.usuario.findUnique({
        where: {id},
        select: {
            role: true
        }
    })
}