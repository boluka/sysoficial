import { ReportPayload } from "@/app/types/form";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import { useRef } from "react";
// Create styles
const styles = StyleSheet.create({
  page: {
    paddingHorizontal: 32,
    paddingTop: 10,
    fontSize: 11,
    lineHeight: 1.6,
    color: "#3f3f46",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e4e7",
  },
  title: {
    fontSize: 26,
    color: "#18181b",
    marginTop: 40,
    paddingBottom: 16,
    borderBottomWidth: 3,
    borderBottomColor: "#e0301e",
  },
  paragraph: {
    marginTop: 20,
  },
  logoContainer: {
    width: 120,
    height: 80,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  logoImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  logoImageE: {
    alignSelf: 'center',
    width: "85%",
    height: "85%",
    objectFit: "contain",
  },
  textReport: {
    fontSize: 11,
    lineHeight: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 3,
    marginTop: 5,
    backgroundColor: "#6B6B6B",
    textAlign: "center",
    fontWeight: "bold",
    color: "#ffffff",
  },
});

const LogoPoliciaPenal = () => {
  return <Image src={{ uri: "/policia_penal.jpg" }} style={styles.logoImageE} />;
};
const LogoGovMS = () => {
  return <Image src={{ uri: "/governo_ms.png" }} style={styles.logoImage} />;
};

export const REPORT_VERSION = Date.now();
export default function Report({ payload }: ReportPayload) {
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
        <View>
          <Text style={styles.textReport}>
            RELATÓRIO DAS OCORRÊNCIA:{" "}
            {payload.formRecebimento?.plantao.toUpperCase()}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
