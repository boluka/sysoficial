"use client";
import { useEffect } from "react";
import { usePDF } from "@react-pdf/renderer";
import Report from "./Report";
import { ReportPayload } from "@/app/types/form";

export default function LivePDFViewer({ payload, date}: ReportPayload & {date: string}) {
  const [instance, updateInstance] = usePDF({
    document: <Report payload={payload} date={date} />,
  });

  useEffect(() => {
    updateInstance(<Report payload={payload} date={date} />);
  }, [payload, updateInstance]);

  if (instance.loading) return <p>Gerando PDF...</p>;
  if (instance.error) return <p>Erro ao gerar PDF: {instance.error}</p>;

  return (
    <iframe
      src={instance.url || ""}
      style={{ width: "100%", height: "100vh", border: "none" }}
    />
  );
}
