import { FormRecebimento } from "@/generated/prisma"
import { styles, colors } from "../Styles"
import { converterDataBr, setCaixaAlta } from "../utils/Formatters"
import { View, Text } from "@react-pdf/renderer"

export default function RelatorioOcorrencias ({form, date}: {form: FormRecebimento | undefined, date:string}) {
  return (
    <View style={styles.box}>
          <Text style={styles.titulo}>
            RELATÓRIO DAS OCORRÊNCIA:{" "}
            {setCaixaAlta(form?.plantao)}
          </Text>
          <View
            style={{
              padding: 3,
              flexDirection: "row",
              justifyContent: "space-evenly",
              gap: 3,
            }}
          >
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.colorSecondary,
                fontWeight: "bold",
                flex: 1,
                lineHeight: 0,
              }}
            >
              <Text style={{ color: "black" }}>DO DIA: </Text>
            </View>
            <Text style={{ fontWeight: "bold" }}>{converterDataBr(date)}</Text>
          </View>
          <View
            style={{
              padding: 3,
              flexDirection: "row",
              justifyContent: "space-evenly",
              gap: 3,
            }}
          >
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.colorSecondary,
                fontWeight: "bold",
                flex: 1,
                lineHeight: 0,
              }}
            >
              <Text style={{ color: "black" }}>PARA O DIA: </Text>
            </View>
            <Text style={{ fontWeight: "bold" }}>
              {converterDataBr(date, 1)}
            </Text>
          </View>
        </View>
  )
}