import { ReportPayload } from "@/app/types/form";
import { Page, Text, View, Document, Image } from "@react-pdf/renderer";
import { colors, styles } from "./Styles";
import RelatorioOcorrencias from "./sections/RelatorioOcorrencias";
import Recebimento from "./sections/Recebimento";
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
        {/* View Recebimento */}
        {/* <Recebimento form={payload.formRecebimento}/> */}
        <View style={styles.box}>
          <Text style={styles.titulo}>RECEBIMENTO:</Text>
          <View style={{ color: "black", padding: 5 }}>
            <Text style={{ textIndent: 5, textAlign: "left" }}>
              Eu,{" "}
              <Text style={{ fontWeight: "bold" }}>
                {payload.formRecebimento?.chefeReceb}
              </Text>{" "}
              recebi os serviços do Instituto Penal de Campo Grande/MS, do Chefe
              de Equipe{" "}
              <Text style={{ fontWeight: "bold" }}>
                {payload.formRecebimento?.chefeEntrega}
              </Text>
              , <Text>{payload.formRecebimento?.chefeAuxiliar}, com: </Text>
            </Text>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                border: "1px solid black",
                lineHeight: 0,
                gap: 4,
              }}
            >
              <Text
                style={{
                  flex: 1,
                  borderRight: "1px solid black",
                  fontWeight: "bold",
                  padding: 2
                }}
              >
                Efetivo Carcerário:
              </Text>
              <Text style={{ flex: 1, fontWeight: "bold", padding: 2 }}>
                {payload.formRecebimento?.efetivoCarc }
              </Text>
            </View>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                flexDirection: "row",
                justifyContent: "space-between",
                borderBottom: "1px solid black",
                borderLeft: "1px solid black",
                borderRight: "1px solid black",
                lineHeight: 0,
                gap: 4,
              }}
            >
              <Text
                style={{
                  flex: 1,
                  borderRight: "1px solid black",
                  fontWeight: "bold",
                  padding: 2
                }}
              >
               Trânsito:
              </Text>
              <Text style={{ flex: 1, fontWeight: "bold", padding: 2 }}>
                {payload.formRecebimento?.transitoCarc }
              </Text>
            </View>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                flexDirection: "row",
                justifyContent: "space-between",
                borderBottom: "1px solid black",
                borderLeft: "1px solid black",
                borderRight: "1px solid black",
                lineHeight: 0,
                gap: 4,
              }}
            >
              <Text
                style={{
                  flex: 1,
                  borderRight: "1px solid black",
                  fontWeight: "bold",
                  padding: 2
                }}
              >
                Material Carga:
              </Text>
              <Text style={{ flex: 1, fontWeight: "bold", fontSize: 9,  padding: 2 }}>
                {payload.formRecebimento?.mat_carga }
              </Text>
            </View>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                flexDirection: "row",
                justifyContent: "space-between",
                borderBottom: "1px solid black",
                borderLeft: "1px solid black",
                borderRight: "1px solid black",
                lineHeight: 0,
                gap: 4,
              }}
            >
              <Text
                style={{
                  flex: 1,
                  borderRight: "1px solid black",
                  fontWeight: "bold",
                  padding: 2
                }}
              >
                Material Bélico:
              </Text>
              <Text style={{ flex: 1, fontWeight: "bold", fontSize: 9,  padding: 2 }}>
                {payload.formRecebimento?.mat_belico }
              </Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
