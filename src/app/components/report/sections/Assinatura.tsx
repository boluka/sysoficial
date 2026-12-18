import { View, Text } from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { FormAssinatura } from "@/generated/prisma";
import { converterDataBr } from "../../../utils/Formatters";


export default function Assinatura({form}: {form?: FormAssinatura}) {
    if(!form){
        return null;    
    }

  return (
    <View style={styles.box}>
      <View style={{ flexDirection: "row", gap: 2 }}>
        <View style={{ gap: 2, padding: 5, width: "50%" }}>
          <View style={{ flexDirection: "row", gap: 2 }}>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                lineHeight: 0,
                padding: 2,
                width: "50%",
              }}
            >
              <Text style={{ fontWeight: "bold", textAlign: "center" }}>
                Passo em:
              </Text>
            </View>
            <View style={{ lineHeight: 0, padding: 2, width: "50%" }}>
              <Text style={{ textAlign: "center" }}>{converterDataBr(form.entrega_data)}</Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 2 }}>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                lineHeight: 0,
                padding: 2,
                width: "50%",
              }}
            >
              <Text style={{ fontWeight: "bold", textAlign: "center" }}>
                Chefe de Equipe:
              </Text>
            </View>
            <View style={{ lineHeight: 0, padding: 2, width: "50%" }}>
              <Text style={{ textAlign: "center" }}>{form.entrega_nome}</Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 2 }}>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                lineHeight: 0,
                padding: 2,
                width: "50%",
              }}
            >
              <Text style={{ fontWeight: "bold", textAlign: "center" }}>
                Matrícula:
              </Text>
            </View>
            <View style={{ lineHeight: 0, padding: 2, width: "50%" }}>
              <Text style={{ textAlign: "center" }}>{form.entrega_matricula}</Text>
            </View>
          </View>
        </View>
        <View style={{ gap: 2, padding: 5, width: "50%" }}>
          <View style={{ flexDirection: "row", gap: 2 }}>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                lineHeight: 0,
                padding: 2,
                width: "50%",
              }}
            >
              <Text style={{ fontWeight: "bold", textAlign: "center" }}>
                Recebo em:
              </Text>
            </View>
            <View style={{ lineHeight: 0, padding: 2, width: "50%" }}>
              <Text style={{ textAlign: "center" }}>{converterDataBr(form.recebe_data)}</Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 2 }}>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                lineHeight: 0,
                padding: 2,
                width: "50%",
              }}
            >
              <Text style={{ fontWeight: "bold", textAlign: "center" }}>
                Chefe de Equipe:
              </Text>
            </View>
            <View style={{ lineHeight: 0, padding: 2, width: "50%" }}>
              <Text style={{ textAlign: "center" }}>{form.recebe_nome}</Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 2 }}>
            <View
              style={{
                backgroundColor: colors.colorSecondary,
                lineHeight: 0,
                padding: 2,
                width: "50%",
              }}
            >
              <Text style={{ fontWeight: "bold", textAlign: "center" }}>
                Matrícula:
              </Text>
            </View>
            <View style={{ lineHeight: 0, padding: 2, width: "50%" }}>
              <Text style={{ textAlign: "center" }}>{form.recebe_matricula}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
