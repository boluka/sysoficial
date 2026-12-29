import { z } from "zod";

export const usuarioSchemaServer = z.strictObject({
  name: z.string().min(5, "O nome deve ter pelo menos 5 caracteres"),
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
matricula: z
  .string()
  .trim()
  .max(15, "A matrícula deve ter no máximo 15 números")
  .regex(/^\d*$/, "Digite somente números em matrícula")
  .nullable()
  .transform((val) => (!val || val === "" ? null : val)),
  administrador: z.boolean()
})
export const usuarioSchemaForm = usuarioSchemaServer.extend({
  confirmPass: z.string()
}).refine((data) => data.password === data.confirmPass, {
  error: "As senhas não coincidem",
  path: ["confirmPass"]
});



export type UsuarioFormData = z.infer<typeof usuarioSchemaForm>
export type UsuarioServerData = z.infer<typeof usuarioSchemaServer>