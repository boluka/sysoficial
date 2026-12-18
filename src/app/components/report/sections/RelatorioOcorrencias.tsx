import { FormRecebimento } from "@/generated/prisma"
import { styles, colors } from "../Styles"
import { converterDataBr, converterDataBrLongo, setCaixaAlta } from "../../../utils/Formatters"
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
              alignSelf: 'flex-start',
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
                width: '50%',
                lineHeight: 0,
                padding: 3
              }}
            >
              <Text style={{ color: "black" }}>DO DIA: </Text>
            </View>
            <View style={{padding: 3, width: '50%'}}>
              <Text style={{lineHeight: 0, fontWeight: "bold", textAlign: 'left' }}>{converterDataBrLongo(date)}</Text>
            </View>
          </View>

          <View
            style={{
              alignSelf: 'flex-start',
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
                width: '50%',
                lineHeight: 0,
                padding: 3
              }}
            >
              <Text style={{ color: "black" }}>PARA O DIA: </Text>
            </View>
            <View style={{padding: 3, width: '50%'}}>
              <Text style={{lineHeight: 0, fontWeight: "bold", textAlign: 'left' }}>{converterDataBrLongo(date,1)}

              </Text>
            </View>
          </View>
          
        </View>
  )
}