import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CircleX, Loader2 } from "lucide-react";
import { SetStateAction, useEffect, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import SelectComponent from "../select/Select";
import { getDatesAction } from "@/app/actions/getDates.actions";
import {
  pdf,
} from "@react-pdf/renderer";
import Report from "../report/Report";
import { generatePDFAction } from "@/app/actions/generatePDF.actions";
import { converterDataISO } from "@/app/utils/Formatters";

interface DataObjeto {
  id: string;
  data: string;
}

const meses = [
  { valor: 1, nome: "Janeiro" },
  { valor: 2, nome: "Fevereiro" },
  { valor: 3, nome: "Março" },
  { valor: 4, nome: "Abril" },
  { valor: 5, nome: "Maio" },
  { valor: 6, nome: "Junho" },
  { valor: 7, nome: "Julho" },
  { valor: 8, nome: "Agosto" },
  { valor: 9, nome: "Setembro" },
  { valor: 10, nome: "Outubro" },
  { valor: 11, nome: "Novembro" },
  { valor: 12, nome: "Dezembro" },
];
const ano = new Date().getFullYear();
const mesAtual = new Date().getMonth() + 1;

export default function DialogGeneratePDF({
  ref,
  datas,
  update
}: {
  ref: React.Ref<HTMLDialogElement>;
  datas: DataObjeto[] | null;
  update: [updateReport: boolean, setUpdateReport: React.Dispatch<SetStateAction<boolean>>]
}) {
  const [mes, setMes] = useState(mesAtual);
  const [datasArr, setDataArr] = useState(datas);
  const [linhaSelecionada, setLinhaSelecionada] = useState<DataObjeto>();
  const searchParams = useSearchParams();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [updateReport, setUpdateReport] = update;
  
  useEffect(() => {
    if(updateReport){
      buscarPDF(mesAtual)
      setUpdateReport(false)
    }
  }, [updateReport])
  useEffect(() => {
    if(datasArr){
      console.log(datasArr)
    }
  }, [datasArr])
  

  const closeModal = () => {
    if (ref && "current" in ref) {
      ref.current?.close();
    }
  };
  const buscarPDF = (mes: number) => {
    setMes(mes);
    startTransition(async () => {
      const data = await getDatesAction(mes, ano);
      setLinhaSelecionada(undefined);
      if (data && data.length === 0) {
        setDataArr([{ data: "Sem dados para mostrar", id: "N/C" }]);
        return;
      }
      
      setDataArr(data);
    });
  };


  const ReportPDFDownload = async () => {
    try {
      if (isGenerating || !linhaSelecionada) {
        return null;
      }
      setIsGenerating(true);
      const date = converterDataISO(linhaSelecionada.data);
      const pdfReport = await generatePDFAction(date);

      if (!pdfReport) {
        return;
      }
      const blob = await pdf(
        <Report payload={pdfReport.payload} date={date} />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `relatorio-plantao-${linhaSelecionada.data}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Erro ao gerar o PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const gerarLinkPDF = () => {
    if (linhaSelecionada) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("tab");
      params.set("date", converterDataISO(linhaSelecionada.data));
      return `/relatorio?${params.toString()}`;
    }
    return "/relatorio";
  };
  return (
    <dialog
      ref={ref}
      className="bg-black/75 starting:opacity-0 opacity-100 transition-all duration-300 min-w-full min-h-screen"
    >
      <div className="w-full min-h-screen flex items-center justify-center ">
        <div className="w-180  rounded-[5px] bg-cinza-escuro p-3  border border-cinza-maisclaro relative">
          <button
            className="absolute top-0 right-0 text-red-500 cursor-pointer hover:text-red-700"
            onClick={closeModal}
          >
            <CircleX />
          </button>

          <h3 className="text-white text-center mb-2">
            Selecione uma data para gerar um PDF:
          </h3>
          <div className="flex justify-center gap-2">
            <div className="w-120 h-60 flex border border-amarelo-claro rounded-[5px] p-0.2 overflow-hidden">
              <Table className="">
                <TableHeader>
                  <TableRow className="">
                    <TableHead className="w-1/2 text-amarelo-claro">
                      Data:
                    </TableHead>
                    <TableHead className="w-1/2 text-amarelo-claro">
                      ID:
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {datasArr &&
                    datasArr.map((e, i) => {
                      const linha = e === linhaSelecionada;
                      return (
                        <TableRow
                          key={i}
                          className={`text-white cursor-pointer ${linha && "bg-accent"}`}
                          onClick={() => {
                            setLinhaSelecionada(e);
                          }}
                        >
                          <TableCell>{e.data}</TableCell>
                          <TableCell>{e.id}</TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </div>

            <div className="flex flex-col justify-start gap-2 w-50">
              <div className="flex flex-row gap-2">
                <p className="text-white">Mês:</p>

                <SelectComponent
                  styles={"flex-1 text-white"}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                    buscarPDF(Number.parseInt(e.target.value));
                  }}
                  value={mes}
                >
                  {meses.map((e) => {
                    return (
                      <option
                        className="bg-cinza-escuro text-amarelo-claro"
                        key={e.valor}
                        value={e.valor}
                      >
                        {e.nome}
                      </option>
                    );
                  })}
                </SelectComponent>
                {isPending && (
                  <Loader2 className="text-white animate-spin h-5" />
                )}
              </div>
              {linhaSelecionada ? (
                <button
                  className="bg-amarelo-claro py-1 px-3 rounded-[5px] text-sm text-black font-bold cursor-pointer hover:bg-cinza-maisescuro hover:text-amarelo-claro"
                  onClick={ReportPDFDownload}
                  disabled={isGenerating}
                >
                  Download
                </button>
              ) : (
                <button
                  className="bg-accent py-1 px-3 rounded-[5px] text-sm text-black font-bold"
                  disabled
                >
                  Download
                </button>
              )}
              {linhaSelecionada ? (
                <Link
                  className="bg-amarelo-claro py-1 px-3 rounded-[5px] text-sm text-black font-bold cursor-pointer hover:bg-cinza-maisescuro hover:text-amarelo-claro text-center"
                  href={gerarLinkPDF()}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                >
                  Visualizar
                </Link>
              ) : (
                <button
                  className="bg-accent py-1 px-3 rounded-[5px] text-sm text-black font-bold"
                  disabled
                >
                  Visualizar
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
