import { View, Text } from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { FormExpediente } from "@/generated/prisma";
import { converterDataBr } from "../../../utils/Formatters";

const cabecalho = () => {
  return (
    <View style={styles.box} wrap={false}>
      <Text style={styles.titulo}>EXPEDIENTE:</Text>
    </View>
  );
};

export default function Expediente({ form }: { form?: FormExpediente }) {
  if (!form) {
    return cabecalho();
  }

  const listaNomes: string[] = form?.pessoas_expediente
    ? JSON.parse(form.pessoas_expediente.toString())
        .split(",")
        .map((item: string) => item.trim())
        .filter(Boolean)
    : [];

  const colunas = 3;
  const linhas: string[][] = [];
  for (let i = 0; i < listaNomes.length; i += colunas) {
    linhas.push(listaNomes.slice(i, i + colunas));
  }
  return (
    <View style={styles.box} wrap={true}>
      <Text style={styles.titulo}>EXPEDIENTE:</Text>
      <View style={{ padding: 5, gap: 3 }}>
        <View
          style={{ flexDirection: "column", border: "1px solid black" }}
          wrap={true}
        >
          {linhas.map((grupo, rowIndex) => (
            <View
              key={rowIndex}
              wrap={false} // Garante que a linha de 3 nomes nunca seja cortada no meio na virada da
              style={{
                flexDirection: "row",
                borderBottomWidth: rowIndex < linhas.length - 1 ? 1 : 0, // Borda horizontal entre as linhas
                borderBottomColor: "#000",
              }}
            >
              {/* Renderiza sempre 3 células por linha para manter as bordas verticais alinhadas até o fim */}
              {[0, 1, 2].map((colIndex) => (
                <View
                  key={colIndex}
                  style={{
                    width: "33.33%", // 3 colunas exatas e alinhadas
                    padding: 4,
                    borderRightWidth: colIndex < 2 ? 1 : 0, // Borda vertical apenas entre as colunas 1-2 e 2-3
                    borderRightColor: "#000",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontSize: 9, lineHeight: 0 }}>
                    {grupo[colIndex] || ""}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
        <View style={{gap: 7}}>
          <View style={{ flexDirection: "row", gap: 2, alignItems: "center" }}>
            <View
              style={[
                {
                  lineHeight: 0,
                  fontSize: 9,
                  width: "30%",
                  backgroundColor: colors.colorSecondary,
                  padding: 3,
                  fontWeight: "bold",
                },
              ]}
            >
              <Text style={{ lineHeight: 0, fontSize: 9 }}>FALTA:</Text>
            </View>
            <View
              style={{
                borderWidth: 1,
                borderColor: colors.colorPrimary,
                flex: 1,
                padding: 2,
              }}
            >
              <Text style={{ lineHeight: 0, fontSize: 9 }}>
                {form.pessoa_falta ?? "N/C"}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 2, alignItems: 'center' }}>
          <View style={[{lineHeight: 0, fontSize: 9,width: '30%', backgroundColor: colors.colorSecondary, padding: 3, fontWeight:'bold'}]}>
            <Text style={{lineHeight: 0, fontSize: 9}}>ATRASO:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, flex: 1, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.pessoa_atraso ?? 'N/C'}</Text>
          </View>
          <View style={{backgroundColor: colors.colorSecondary, alignItems: 'center', padding: 3}}>
            <Text style={{lineHeight: 0, fontWeight: 'bold', fontSize: 9}}>DE:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.atraso_horario_de ?? 'N/C'}</Text>
          </View>
          <View style={{backgroundColor: colors.colorSecondary, alignItems: 'center', padding: 3}}>
            <Text style={{lineHeight: 0, fontWeight: 'bold', fontSize: 9}}>ATÉ:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.atraso_horario_ate ?? 'N/C'}</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 2, alignItems: 'center' }}>
          <View style={[{lineHeight: 0, fontSize: 9,width: '30%', backgroundColor: colors.colorSecondary, padding: 3, fontWeight:'bold'}]}>
            <Text style={{lineHeight: 0, fontSize: 9}}>FÉRIAS:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, flex: 1, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.pessoa_ferias ?? 'N/C'}</Text>
          </View>
          <View style={{backgroundColor: colors.colorSecondary, alignItems: 'center', padding: 3}}>
            <Text style={{lineHeight: 0, fontWeight: 'bold', fontSize: 9}}>ATÉ:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.ferias_ate != null ? converterDataBr(form.ferias_ate) : "N/C"}</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 2, alignItems: 'center' }}>
          <View style={[{lineHeight: 0, fontSize: 9,width: '30%', backgroundColor: colors.colorSecondary, padding: 3, fontWeight:'bold'}]}>
            <Text style={{lineHeight: 0, fontSize: 9}}>RETORNO DE FÉRIAS:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, flex: 1, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.retorno_ferias ?? 'N/C'}</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 2, alignItems: 'center' }}>
          <View style={[{lineHeight: 0, fontSize: 9,width: '30%', backgroundColor: colors.colorSecondary, padding: 3, fontWeight:'bold'}]}>
            <Text style={{lineHeight: 0, fontSize: 9}}>ATESTADO:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, flex: 1, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.pessoa_atestado ?? 'N/C'}</Text>
          </View>
           <View style={{backgroundColor: colors.colorSecondary, alignItems: 'center', padding: 3}}>
            <Text style={{lineHeight: 0, fontWeight: 'bold', fontSize: 9}}>DE:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, padding: 2, width: '10%'}}> 
            <Text style={{lineHeight: 0, fontSize: 9, textAlign: 'right'}}>{form.atestado_dias ?? 'N/C'}</Text>
          </View>
                     <View style={{backgroundColor: colors.colorSecondary, alignItems: 'center', padding: 3}}>
            <Text style={{lineHeight: 0, fontWeight: 'bold', fontSize: 9}}>DIAS:</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 2, alignItems: 'center' }}>
          <View style={[{lineHeight: 0, fontSize: 9,width: '30%', backgroundColor: colors.colorSecondary, padding: 3, fontWeight:'bold'}]}>
            <Text style={{lineHeight: 0, fontSize: 9}}>RETORNO DE ATESTADO:</Text>
          </View>
          <View style={{borderWidth: 1,borderColor: colors.colorPrimary, flex: 1, padding: 2}}> 
            <Text style={{lineHeight: 0, fontSize: 9}}>{form.retorno_atestado ?? 'N/C'}</Text>
          </View>
        </View>
        </View>
      </View>
    </View>
  );
}
