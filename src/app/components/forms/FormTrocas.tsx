import { FormTrocas as ObjFormTrocas } from "@/generated/prisma";
import DateComponent from "../date/date";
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
  substituto: string;
  substituido: string;
  entrada_data: string;
  entrada_horario: string;
  saida_data: string;
  saida_horario: string;
}

const formatarDataBr = (date: string): string => {
  return new Date(date).toLocaleDateString("pt-BR", { timeZone: "UTC" });
};

export default function FormTrocas({
  person,
  onSave,
  cacheData,
  readyData,
  generateData,
}: FormProps<ObjFormTrocas>) {
  const [substituto, setSubstituto] = useState("");
  const [substituido, setSubstituido] = useState("");
  const [dataEntrada, setDataEntrada] = useState("");
  const [horarioEntrada, setHorarioEntrada] = useState("00:00");
  const [dataSaida, setDataSaida] = useState("");
  const [horarioSaida, setHorarioSaida] = useState("00:00");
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
          {
            substituto: substituto,
            substituido: substituido,
            entrada_horario: horarioEntrada,
            entrada_data: formatarDataBr(dataEntrada),
            saida_horario: horarioSaida,
            saida_data: formatarDataBr(dataSaida),
          },
        ];
      }
      return [
        {
          substituto: substituto,
          substituido: substituido,
          entrada_horario: horarioEntrada,
          entrada_data: dataEntrada,
          saida_horario: horarioSaida,
          saida_data: dataSaida,
        },
      ];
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
        Trocas de serviço
      </h2>
      <section className={`${styles["style-div"]} flex flex-col`}>
        <fieldset className="flex w-full gap-2 border border-amarelo-claro rounded-[5px] p-2">
          <legend className="text-amarelo-claro text-center">Servidores</legend>
          <div className="flex w-full gap-2">
            <p>Substituto:</p>
            <ComboboxBasic
              items={person ? person : []}
              onChange={(e) => {
                setSubstituto(e ?? "");
              }}
              value={substituto}
            />
          </div>
          <div className="flex w-full  gap-2">
            <p>Substituído:</p>
            <ComboboxBasic
              items={person ? person : []}
              onChange={(e) => {
                setSubstituido(e ?? "");
              }}
              value={substituido}
            />
          </div>
        </fieldset>
        <fieldset className="flex w-full justify-around gap-2 border border-amarelo-claro rounded-[5px] p-2">
          <legend className="text-amarelo-claro text-center">
            Horários e Data
          </legend>
          <div className="flex items-center justify-center gap-2">
            <p>Entrada:</p>
            <DateComponent setDate={setDataEntrada} value={dataEntrada} />
            <TimeComponent
              onChange={setHorarioEntrada}
              value={horarioEntrada}
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <p>Saída:</p>
            <DateComponent setDate={setDataSaida} value={dataSaida} />
            <TimeComponent onChange={setHorarioSaida} value={horarioSaida} />
          </div>
        </fieldset>
        <section className="flex max-h-50 border rounded-[5px] border-amarelo-claro w-full">
          <Table className="">
            <TableHeader>
              <TableRow>
                <TableHead className="text-amarelo-claro">Substituto</TableHead>
                <TableHead className="text-amarelo-claro">
                  Substituido
                </TableHead>
                <TableHead className="text-amarelo-claro">
                  Horario/Entrada
                </TableHead>
                <TableHead className="text-amarelo-claro">
                  Data/Entrada
                </TableHead>
                <TableHead className="text-amarelo-claro">
                  Horario/Saida
                </TableHead>
                <TableHead className="text-amarelo-claro">Data/Saida</TableHead>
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
                      <TableCell>{e.substituto}</TableCell>
                      <TableCell>{e.substituido}</TableCell>
                      <TableCell>{e.entrada_data}</TableCell>
                      <TableCell>{e.entrada_horario}</TableCell>
                      <TableCell>{e.saida_data}</TableCell>
                      <TableCell>{e.saida_horario}</TableCell>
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
      </section>
    </FormDefault>
  );
}
