import { Loader2, Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { SetStateAction, TransitionStartFunction } from "react";
import { Usuario } from "@/generated/prisma";
import { deleteUserAction } from "@/app/actions/deleteUser.actions";

export function AlertDialogDelete({open, useTrasition, useState, onOpenChange}: {useTrasition: [boolean, TransitionStartFunction], useState: [Usuario | null, (user: Usuario | null) => void], open: Usuario | null, onOpenChange: (open:any) => void}) {
  
  const [isPending, startTransition] = useTrasition
  const [userToDelete, setUserToDelete] = useState
  
  return (
    <AlertDialog open={!!open} onOpenChange={onOpenChange}>
      {/* <AlertDialogTrigger
        render={<Button variant="destructive"><CircleX width={20}/></Button>}
      /> */}
      <AlertDialogContent size="sm">
        <AlertDialogHeader className="grid grid-rows-2">
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle className="text-white">Deletar usuário?</AlertDialogTitle>
          <AlertDialogDescription className="text-base">
            Essa ação é irreversível!
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="bg-black">
          <AlertDialogCancel variant="outline">Cancelar</AlertDialogCancel>
          <AlertDialogAction variant="destructive" className="border border-red-500 cursor-pointer"   disabled={isPending}
        onClick={(e) => {
          e.preventDefault();
          if (!userToDelete) return;
          startTransition(async () => {
            console.log(userToDelete)
            const res = await deleteUserAction(userToDelete.id, userToDelete.user);
            if (!res.success) {
              setUserToDelete(null);
              return;
            }
            setUserToDelete(null);
          });
        }}>{isPending ? "Deletando..." : "Deletar"}
        {isPending && <Loader2 className="text-red-500 animate-spin h-7" />}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
