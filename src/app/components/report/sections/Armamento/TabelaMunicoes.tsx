import { FormArmamento } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { colors } from "../../Styles";


export default function TabelaMunicoes({form}: {form?: FormArmamento}){
    return (
        <View style={{ flex: 1, border: "1px solid black" }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  lineHeight: 0,
                  borderBottom: "1px solid black",
                }}
              >
                <Text
                  style={{
                    flex: 1,
                    
                    padding: 3,
                    borderRight: "1px solid black",
                  }}
                >
                  Munição:
                </Text>
                <Text style={{ flex: 1, padding: 3, fontWeight: "bold", backgroundColor: colors.colorSecondary }}>
                  {form?.municao}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "column",
                  lineHeight: 0,
                }}
              >
                <Text
                  style={{
                    backgroundColor: colors.colorPrimary,
                    color: 'white',
                    padding: 3,
                    textAlign: "center",
                    borderBottom: '1px solid black',
                    fontWeight: 'bold'
                  }}
                >
                  Carregadores:
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    lineHeight: 0,
                    borderBottom: "1px solid black",
                  }}
                >
                  <Text
                    style={{
                      flex: 1,
                     
                      padding: 3,
                      borderRight: "1px solid black",
                      fontSize: 10
                    }}
                  >
                    De 15 para pistola:
                  </Text>
                  <Text style={{ flex: 1, padding: 3, fontWeight: "bold",  backgroundColor: colors.colorSecondary }}>
                    {form?.qtPistola}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    lineHeight: 0,
                    borderBottom: "1px solid black",
                  }}
                >
                  <Text
                    style={{
                      flex: 1,
                      padding: 3,
                      borderRight: "1px solid black",
                      fontSize: 10
                    }}
                  >
                    De 15 para carabina:
                  </Text>
                  <Text style={{ flex: 1, padding: 3, fontWeight: "bold", backgroundColor: colors.colorSecondary }}>
                    {form?.qtCarabinaQuinze}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    lineHeight: 0,
                  }}
                >
                  <Text
                    style={{
                      flex: 1,
                      borderRight: "1px solid black",
                      padding: 3,
                      fontSize: 10
                    }}
                  >
                    De 30 para carabina:
                  </Text>
                  <Text style={{ flex: 1, padding: 3, fontWeight: "bold",  backgroundColor: colors.colorSecondary }}>
                    {form?.qtCarabinaTrinta}
                  </Text>
                </View>
              </View>
            </View>
    )
}