import { z } from "zod";

export const usuarioSchema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  password: z
  .string()
  .min(8, "A senha deve ter no mínimo 8 caracteres")
  .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula")
  .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula")
  .regex(/[0-9]/, "A senha deve conter pelo menos um número")
  .regex(/[^A-Za-z0-9]/, "A senha deve conter pelo menos um caractere especial (ex: @, #, $, !)"),
  user: z
    .string()
    .min(3, "O usuário deve ter pelo menos 3 caracteres")
    .regex(/^[a-z0-9._]+$/, "Use apenas letras minúsculas, números, ponto ou underline"),
  confirmPass: z.string()
}).refine((data) => data.password === data.confirmPass, {
  error: "As senhas não coincidem",
  path: ["confirmPass"]
});

export type UsuarioFormData = z.infer<typeof usuarioSchema>
