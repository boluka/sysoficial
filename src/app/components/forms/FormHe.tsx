import { FormHe as ObjFormHe } from "@/generated/prisma";
import TimeComponent from "../time/TimeComponent";
import FormDefault from "./FormDefault";
import styles from "./styles-forms.module.css";
import { useEffect, useState } from "react";
import { ComboboxBasic } from "../shadcn/combobox/ComboboxBasic";
import { FormProps } from "@/app/interfaces/FormProps";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

interface TableServidoresHe {
  servidor: string;
  inicio: string;
  termino: string;
}

export default function FormHe({
  person,
  onSave,
  cacheData,
  readyData,
  generateData,
}: FormProps<ObjFormHe>) {
  const [servidorHe, setServidorHe] = useState<string>("");
  const [inicioHe, setInicioHe] = useState<string>("00:00");
  const [terminoHe, setTerminoHe] = useState<string>("00:00");
  const [servidoresHe, setServidoresHe] = useState<TableServidoresHe[] | null>(
    null,
  );
  const [linhaSelecionada, setLinhaSelecionada] = useState<TableServidoresHe>();

  useEffect(() => {
    if (generateData) {
      onSave({
        servidores: JSON.stringify(servidoresHe),
        relatorioId: "",
        id: 0,
      });
      readyData && readyData(true);
    }
  }, [generateData]);

  useEffect(() => {
    if (cacheData && cacheData.payload) {
      const { servidores } = cacheData.payload;
      if (servidores) {
        setServidoresHe(JSON.parse(servidores.toString()));
      }
    } else {
      setServidoresHe([]);
    }
  }, [cacheData]);

  const handleInsert = (e: React.MouseEvent) => {
    e.preventDefault();
    setServidoresHe((prev) => {
      if (prev) {
        return [
          ...prev,
          { servidor: servidorHe, inicio: inicioHe, termino: terminoHe },
        ];
      }
      return [{ servidor: servidorHe, inicio: inicioHe, termino: terminoHe }];
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    setServidoresHe((prev) => {
      if (prev) {
        const prevState = [...prev];
        return prevState.filter((e) => {
          return e !== linhaSelecionada;
        });
      }
      return [];
    });
  };
  return (
    <FormDefault>
      <h2 className="text-center bg-cinza-escuro rounded-[5px] text-amarelo-claro text-[1.3em] font-bold">
        Hora extra
      </h2>
      <section
        className={`${styles["style-div"]} flex flex-col justify-between `}
      >
        <section className="flex max-h-50 border rounded-[5px] border-amarelo-claro w-full">
          <Table className="">
            <TableHeader>
              <TableRow>
                <TableHead className="text-amarelo-claro">Servidor</TableHead>
                <TableHead className="text-amarelo-claro">Ínicio</TableHead>
                <TableHead className="text-amarelo-claro">Término</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {servidoresHe &&
                servidoresHe.map((e, i) => {
                  const linha = linhaSelecionada === e;

                  return (
                    <TableRow
                      className={`${linha && "bg-accent"} cursor-pointer`}
                      key={i}
                      onClick={() => {
                        setLinhaSelecionada(e);
                      }}
                    >
                      <TableCell>{e.servidor}</TableCell>
                      <TableCell>{e.inicio}</TableCell>
                      <TableCell>{e.termino}</TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </section>
        <div className="flex gap-2">
          <button
            className="bg-amarelo-claro py-1 px-3 flex-1 rounded-[5px] text-sm text-black font-bold cursor-pointer hover:bg-cinza-maisescuro hover:text-amarelo-claro transition-all duration-200"
            onClick={handleInsert}
          >
            Inserir
          </button>
          <button
            className="bg-amarelo-claro py-1 px-3 rounded-[5px] flex-1 text-sm text-black font-bold cursor-pointer hover:bg-cinza-maisescuro hover:text-amarelo-claro transition-all duration-200"
            onClick={handleDelete}
          >
            Excluir
          </button>
        </div>
        <section className="flex justify-between gap-2 ">
          <div className="flex gap-2">
            <p className="">Servidor: </p>
            <ComboboxBasic
              items={person ?? []}
              onChange={(e) => {
                setServidorHe(e ?? "");
              }}
              value={servidorHe}
            />
          </div>
          <div className="flex gap-2">
            <p className="">Ínicio: </p>
            <TimeComponent onChange={setInicioHe} value={inicioHe} />
          </div>
          <div className="flex gap-2">
            <p className="">Término: </p>
            <TimeComponent onChange={setTerminoHe} value={terminoHe} />
          </div>
        </section>
      </section>
    </FormDefault>
  );
}
