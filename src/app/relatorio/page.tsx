"use client";
import { Suspense, useEffect, useState } from "react";
import Report from "../components/report/Report";
import dynamic from "next/dynamic";
import { useReportExport } from "@/hooks/useReportExport";
import { useSearchParams } from "next/navigation";
import { ReportPayload } from "../types/form";

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  {
    ssr: false,
    loading: () => <p>Carregando PDF...</p>,
  },
);
// const CustomPDFViewer = dynamic(() => import("@/app/components/report/LivePDFViewer"), {
//   ssr:false,
//   loading: () => <p>Carregar PDF...</p>
// })
const ReportContent = () => {
  const { fetchDataReport } = useReportExport();
  const [data, setData] = useState<ReportPayload>();
  const [loading, setLoading] = useState(true);
  const useSearch = useSearchParams();
  const date = useSearch.get("date");

  useEffect(() => {
    if (!date) {
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const dataReport = await fetchDataReport(date);
        if (dataReport.sucess) {
          const {formRecebimento, formArmamento, formEquipe, formTrocas, formHe, formExpediente, formRevezamento, formRotinaDiaria, formEntradaPresos, formSaidaPresos,formMudancaCelaOperacional
          ,formPedidoSeguro, formEscoltaPresos, formEscoltaNaoRealizada, formSigo, formInclusaoRetorno, formDadosFinais, formEncerramento,formAssinatura
          } = dataReport.payload
          setData({
            payload: {
              formRecebimento,
              formArmamento,
              formEquipe,
              formTrocas,
              formHe,
              formExpediente,
              formRevezamento,
              formRotinaDiaria,
              formEntradaPresos,
              formSaidaPresos,
              formMudancaCelaOperacional,
              formPedidoSeguro,
              formEscoltaPresos,
              formEscoltaNaoRealizada,
              formSigo,
              formInclusaoRetorno,
              formDadosFinais,
              formEncerramento,
              formAssinatura
            },
          });
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    })();
  }, [useSearch]);
  if (loading) return <p>Buscando dados do relatório...</p>;
  if (!data) return <p>Nenhum dado encontrado para a data informada.</p>;

  return (
    <PDFViewer style={{ width: "100%", height: "100vh" }}>
      <Report payload={data.payload} date={date || '00/00/00'} />
    </PDFViewer>
    // <CustomPDFViewer payload={data.payload} date={date || '00/00/00'}/>
  );
};
export default function Page() {
  return (
    <Suspense fallback={<p>Carregando parâmetros...</p>}>
      <ReportContent/>
    </Suspense>
  );
}
