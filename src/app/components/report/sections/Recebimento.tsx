import { FormRecebimento } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { verificarValorString } from "../../../utils/Formatters";

const Cabecalho = () => {
  return (<View style={styles.box}><Text style={styles.titulo}>RECEBIMENTO:</Text></View>)
}

export default function Recebimento({form}: {form?: FormRecebimento}) {

  if(!form){
    return <Cabecalho/>
  }

    return (
      <View style={styles.box}>
          <Text style={styles.titulo}>RECEBIMENTO:</Text>
          <View style={{ color: "black", padding: 5 }}>
            <Text style={{ textIndent: 5, textAlign: "left" }}>
              Eu,{" "}
              <Text style={{ fontWeight: "bold" }}>
                {verificarValorString(form.chefeReceb)}
              </Text>{" "}
              recebi os serviços do Instituto Penal de Campo Grande/MS, do Chefe
              de Equipe{" "}
              <Text style={{ fontWeight: "bold" }}>
                {verificarValorString(form.chefeEntrega)}
              </Text>
              , <Text>{verificarValorString(form.chefeAuxiliar)}, com: </Text>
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
                {verificarValorString(form.efetivoCarc.toString())}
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
                {form?.transitoCarc }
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
                {form?.mat_carga }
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
                {verificarValorString(form.mat_belico.toString() )}
              </Text>
            </View>
          </View>
        </View>
    )
}   