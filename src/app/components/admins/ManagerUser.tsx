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
import { UsuarioFormData, usuarioSchemaForm } from "@/app/schemas/Usuario";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleX, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { createUserAction } from "@/app/actions/createUser.actions";
import { AlertDialogDelete } from "../shadcn/alert/AlertDialog";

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
  const [userToDelete, setUserToDelete] = useState<Usuario | null>(null);

  const [closeCard, setCloseCard] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [messageError, setMessageError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UsuarioFormData>({
    resolver: zodResolver(usuarioSchemaForm),
  });
  const listaErros = Object.values(errors);

  const onSubmit = (dados: UsuarioFormData) => {
    const { confirmPass, ...data } = dados;

    startTransition(async () => {
      const response = await createUserAction(data);
      if (response.error) {
        setMessageError(response.error);
        setTimeout(() => {
          setMessageError("");
        }, 3000);
        return;
      }
      reset();
    });
  };

  const minimoLinhas = 15;
  const quantidadeVazias = Math.max(0, minimoLinhas - users.length);

  return (
    <div className="flex justify-center gap-2 w-full ">
      <section className="flex flex-col gap-2 max-h-170 w-1/2  self-center">
        <div className="flex justify-center gap-1">
          <button className="p-1 border cursor-pointer border-amarelo-claro text-sm font-bold bg-amarelo-claro rounded-[5px]">
            Visualizar
          </button>
          <button
            className={`cursor-pointer p-1 border text-sm border-amarelo-claro rounded-[5px] ${!closeCard ? "bg-amarelo-claro font-bold" : "text-white"} `}
            onClick={() => setCloseCard(false)}
          >
            Criar Usuário
          </button>
        </div>
        <div className="flex border w-full rounded-2xl shadow-2xl overflow-hidden">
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
                    className={`text-white hover:bg-gray-700 ${e.user.trim() === "admin" && "pointer-events-none"} ${i % 2 == 0 && "bg-cinza-escuro"}`}
                    key={i}
                  >
                    <TableCell>{e.id}</TableCell>
                    <TableCell>{e.user}</TableCell>
                    <TableCell>{e.name}</TableCell>
                    <TableCell>{e.enrollment || "-"}</TableCell>
                    <TableCell>{converterDateTimeBr(e.dateCreation)}</TableCell>
                    <TableCell>
                      {e.role === "ADMIN"
                        ? inputCheck(true)
                        : inputCheck(false)}
                    </TableCell>
                    <TableCell>
                      {e.status === "ATIVO"
                        ? inputCheck(true)
                        : inputCheck(false)}
                    </TableCell>
                    {e.user !== "admin" ? (
                      <TableCell>
                        <button className="text-red-500 hover:text-red-700 cursor-pointer"
                        onClick={() => {setUserToDelete(e)}}>
                          <CircleX width={20} />
                        </button>
                      </TableCell>
                    ) : (
                      <TableCell>&nbsp;</TableCell>
                    )}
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
                  <TableCell>&nbsp;</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
      <section
        className={`w-1/3  border rounded-2xl shadow-2xl self-center ${closeCard && "hidden"}`}
      >
        <form
          action=""
          className="flex flex-col gap-5  overflow-hidden rounded-2xl h-full p-5 relative"
          onSubmit={handleSubmit(onSubmit, (err) => {
            console.log(err);
          })}
        >
          <button
            className="absolute top-1 right-1 text-red-500 cursor-pointer hover:text-red-700"
            onClick={() => {
              setCloseCard(true);
            }}
          >
            <CircleX />
          </button>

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
              Usuário:
            </label>
            <InputComponentForm
              type="text"
              placeholder="Login"
              erro={errors.user?.message}
              {...register("user")}
            />
          </div>
          <div className="flex gap-2">
            <label htmlFor="" className="text-white">
              Senha:
            </label>
            <InputComponentForm
              type="password"
              styles="flex-1"
              erro={errors.password?.message}
              {...register("password")}
            />
            <label htmlFor="" className="text-white">
              Confirmar senha:
            </label>
            <InputComponentForm
              type="password"
              styles="flex-1"
              erro={errors.confirmPass?.message}
              {...register("confirmPass")}
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="flex-1 flex items-center justify-center gap-2 border border-amarelo-escuro rounded-[5px]">
              <label htmlFor="" className="text-white">
                Administrador:
              </label>
              <InputCheckBoxForm {...register("administrador")} />
            </div>
            <label htmlFor="" className="text-white">
              Matrícula:
            </label>
            <InputComponentForm
              type="text"
              erro={errors.matricula?.message}
              {...register("matricula")}
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <button
                className="bg-amarelo-claro py-1 px-4 rounded-[5px] text-sm text-black font-bold cursor-pointer hover:bg-cinza-maisescuro hover:text-amarelo-claro flex-1"
                disabled={isPending}
              >
                {isPending ? "Criando Usuário..." : "Salvar"}
              </button>
              {isPending && <Loader2 className="text-white animate-spin h-7" />}
            </div>
            {listaErros.length > 0 && (
              <span className="text-white p-1 bg-red-900/50 border border-red-500/50 text-center rounded-[5px] transition-all duration-200 ease-in-out">
                {listaErros[0].message}
              </span>
            )}
            {messageError.length > 0 && (
              <span className="text-white p-1 bg-red-900/50 border border-red-500/50 text-center rounded-[5px] transition-all duration-200 ease-in-out">
                {messageError}
              </span>
            )}
          </div>
        </form>
      </section>
      <AlertDialogDelete
        open={userToDelete}
        onOpenChange={(open: any) => !open && setUserToDelete(null)}
        useTrasition={[isPending, startTransition]}
        useState={[userToDelete, setUserToDelete]}
      />
    </div>
  );
}
