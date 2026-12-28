"use client";
import { converterDateTimeBr } from "@/app/utils/Formatters";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Usuario } from "@/generated/prisma";
import InputCheckBoxForm from "../input/InputCheckBoxForm";
import InputComponentForm from "../input/InputComponentForm";
import { UsuarioFormData, usuarioSchema } from "@/app/schemas/Usuario";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { SquareUser, UserRound } from "lucide-react";

const inputCheck = (checked: boolean) => {
  return (
    <input
      type="checkbox"
      defaultChecked={checked}
      className="accent-amarelo-claro"
    ></input>
  );
};

export default function ManagerUser({ users }: { users: Usuario[] }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UsuarioFormData>({
    resolver: zodResolver(usuarioSchema),
  });
  const listaErros = Object.values(errors);

  const onSubmit = (dados: UsuarioFormData) => {
    // Os dados já chegam validados e tipados aqui
    console.log(dados);
  };

  const minimoLinhas = 8;
  const quantidadeVazias = Math.max(0, minimoLinhas - users.length);

  return (
    <div className="flex flex-col justify-center gap-2 w-full ">
      
      <section className="flex max-h-150 border w-1/2 rounded-2xl shadow-2xl overflow-hidden self-center">
        <Table className="rounded-2xl overflow-hidden">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-amarelo-claro">ID</TableHead>
              <TableHead className="text-amarelo-claro">Usuário</TableHead>
              <TableHead className="text-amarelo-claro">Nome</TableHead>
              <TableHead className="text-amarelo-claro">Matrícula</TableHead>

              <TableHead className="text-amarelo-claro">
                Data de criação:
              </TableHead>
              <TableHead className="text-amarelo-claro">Admin</TableHead>
              <TableHead className="text-amarelo-claro">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((e, i) => {
              return (
                <TableRow
                  className={`text-white ${e.user.trim() === "admin" && "pointer-events-none"} ${i % 2 == 0 && "bg-cinza-escuro"}`}
                  key={i}
                >
                  <TableCell>{e.id}</TableCell>
                  <TableCell>{e.user}</TableCell>
                  <TableCell>{e.name}</TableCell>
                  <TableCell>{e.enrollment}</TableCell>
                  <TableCell>{converterDateTimeBr(e.dateCreation)}</TableCell>
                  <TableCell>
                    {e.role === "ADMIN" ? inputCheck(true) : inputCheck(false)}
                  </TableCell>
                  <TableCell>
                    {e.status === "ATIVO"
                      ? inputCheck(true)
                      : inputCheck(false)}
                  </TableCell>
                </TableRow>
              );
            })}
            {Array.from({ length: quantidadeVazias }).map((_, i) => (
              <TableRow
                key={`vazia-${i}`}
                className={`hover:bg-transparent ${(i + 1) % 2 == 0 && "bg-cinza-escuro"}`}
              >
                {/* &nbsp; garante que a célula mantenha a mesma altura de uma linha com texto */}
                <TableCell className="">&nbsp;</TableCell>
                <TableCell>&nbsp;</TableCell>
                <TableCell>&nbsp;</TableCell>
                <TableCell>&nbsp;</TableCell>
                <TableCell>&nbsp;</TableCell>
                <TableCell>&nbsp;</TableCell>
                <TableCell>&nbsp;</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
      <section className="grid grid-cols-[75%_1fr] w-1/2  border rounded-2xl shadow-2xl self-center">
          <div>
            <form
              action=""
              className="flex flex-col gap-5  overflow-hidden rounded-2xl h-full p-5"
              onSubmit={handleSubmit(onSubmit, (err) => {
                console.log(err);
              })}
            >
          
              <h2 className="text-amarelo-claro text-center p-1 rounded-[5px] ">
                Criar/Alterar Usuário
              </h2>
              <div className="flex gap-2">
                <label htmlFor="" className="text-white">
                  Nome:
                </label>
                <InputComponentForm
                  type="text"
                  styles="flex-1"
                  placeholder="Nome Completo"
                  erro={errors.name?.message}
                  {...register("name")}
                />
                <label htmlFor="" className="text-white">
                  Usuário:{" "}
                </label>
                <InputComponentForm type="text" placeholder="Login"
                erro={errors.user?.message} {...register("user")}/>
          
              </div>
              <div className="flex gap-2">
                <label htmlFor="" className="text-white">
                  Senha:
                </label>
                <InputComponentForm type="password" styles="flex-1"
                erro={errors.password?.message}
                  {...register("password")} />
                <label htmlFor="" className="text-white">
                  Confirmar senha:{" "}
                </label>
                <InputComponentForm type="password" styles="flex-1"
                erro={errors.confirmPass?.message}
                  {...register("confirmPass")}/>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="flex-1 flex items-center justify-center gap-2 border border-amarelo-escuro rounded-[5px]">
                  <label htmlFor="" className="text-white">
                    Administrador:{" "}
                  </label>
                  <InputCheckBoxForm />
                </div>
                <label htmlFor="" className="text-white">
                  Matrícula:{" "}
                </label>
                <InputComponentForm type="text" />
              </div>
              <button className="bg-amarelo-claro py-1 px-4 rounded-[5px] text-sm text-black font-bold cursor-pointer hover:bg-cinza-maisescuro hover:text-amarelo-claro">
                Salvar{" "}
              </button>
              {listaErros.length > 0 && (
                <span className="text-white p-1 bg-red-900/50 text-center rounded-[5px] transition-all duration-200 ease-in-out">
                  {listaErros[0].message}
                </span>
              )}
            </form>
          </div>
          <div className="flex items-center">
            <SquareUser strokeWidth="0.6" size={170} className=" text-amarelo-claro"/>
          </div>
      </section>
    </div>
  );
}
