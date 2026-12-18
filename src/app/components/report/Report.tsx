import { ReportPayload } from "@/app/types/form";
import {
  Page,
  Text,
  View,
  Document,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import { colors, styles } from "./Styles";
import RelatorioOcorrencias from "./sections/RelatorioOcorrencias";
import Recebimento from "./sections/Recebimento";
import Armamento from "./sections/Armamento";
import { InputJsonValue, JsonValue } from "@/generated/prisma/runtime/client";
import Equipe from "./sections/Equipe";
import Rodape from "./sections/Rodape";
import Trocas from "./sections/Trocas";
import He from "./sections/He";
import Expediente from "./sections/Expediente";
import {
  converterDataBr,
  converterDataBrLongo,
  verificarValorString,
} from "../../utils/Formatters";
import Revezamento from "./sections/Revezamento";
import Rotina from "./sections/Rotina";
import EntradaPresos from "./sections/EntradaPresos";
import SaidaPresos from "./sections/SaidaPresos";
import MudancaCela from "./sections/MudancaCela";
import PedidoSeguro from "./sections/PedidoSeguro";
import EscoltaPresos from "./sections/EscoltaPresos";
import EscoltaNaoRealizada from "./sections/EscoltaNaoRealizada";
import Sigo from "./sections/SIGO";
import InclusaoRetorno from "./sections/InclusaoRetorno";
import DadosFinais from "./sections/DadosFinais";
import Encerramento from "./sections/Encerramento";
import Assinatura from "./sections/Assinatura";
// Create styles
const LogoPoliciaPenal = () => {
  return (
    <Image
      src={{ uri: "/policia_penal.jpg" }}
      style={styles.logoImagemPoliciaPenal}
    />
  );
};
const LogoGovMS = () => {
  return (
    <Image src={{ uri: "/governo_ms.png" }} style={styles.logoImagemGovMS} />
  );
};

export const REPORT_VERSION = Date.now();
export default function Report({
  payload,
  date,
}: ReportPayload & { date: string }) {
  let form = payload.formEncerramento;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.logoContainer}> {<LogoPoliciaPenal />}</View>
          <View style={{ alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontWeight: "bold", textAlign: "center" }}>
              AGEPEN
            </Text>
            <Text style={{ fontSize: 10, lineHeight: 1, textAlign: "center" }}>
              Agência Estadual de Administração do {"\n"} Sistema Penitenciário
            </Text>
            <Text style={{ fontSize: 8, marginTop: 7, lineHeight: 1 }}>
              INSTITUTO PENAL DE CAMPO GRANDE - IPCG
            </Text>
          </View>
          <View style={styles.logoContainer}> {<LogoGovMS />}</View>
        </View>

        <RelatorioOcorrencias date={date} form={payload.formRecebimento} />
        <Recebimento form={payload.formRecebimento} />
        <Armamento form={payload.formArmamento} />
        <Equipe form={payload.formEquipe} />
        <Trocas form={payload.formTrocas} />
        <He form={payload.formHe} />
        <Expediente form={payload.formExpediente} />
        <Revezamento form={payload.formRevezamento} />
        <Rotina form={payload.formRotinaDiaria} />
        <EntradaPresos form={payload.formEntradaPresos} />
        <SaidaPresos form={payload.formSaidaPresos} />
        <MudancaCela form={payload.formMudancaCelaOperacional} />
        <PedidoSeguro form={payload.formPedidoSeguro} />
        <EscoltaPresos form={payload.formEscoltaPresos} />
        <EscoltaNaoRealizada form={payload.formEscoltaNaoRealizada} />
        <Sigo form={payload.formSigo} />
        <InclusaoRetorno form={payload.formInclusaoRetorno} />
        <DadosFinais form={payload.formDadosFinais} />
        <Encerramento form={payload.formEncerramento} />
        <Assinatura form={payload.formAssinatura}/>
        <Rodape />
      </Page>
    </Document>
  );
}
