import { View, Text } from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { FormArmamento } from "@/generated/prisma";

const TabelaArmamento = ({ armamentoJson }: { armamentoJson?: string }) => {
  if (!armamentoJson) return null;

  let armamentos = [];
  try {
    armamentos = JSON.parse(armamentoJson);
  } catch (error) {
    return null;
  }

  if (!Array.isArray(armamentos) || armamentos.length === 0) return null;

  return (
    <View>
      <View style={styles.tabela}>
        {/* Cabeçalho da Tabela */}
        <View style={styles.linhaCabecalho}>
          <Text style={styles.coluna}>Tipo / Modelo</Text>
          <Text style={styles.coluna}>Numeração</Text>
        </View>
        {/* Linhas da Tabela */}
        {armamentos.map((item: any, index: number) => (
          <View
            key={index}
            style={[styles.linha, index % 2 !== 0 ? styles.linhaOdd : {}]}
          >
            <Text style={styles.coluna}>{item.tipo}</Text>
            <Text style={styles.coluna}>{item.num}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
const TabelaMunicoes = ({ form }: { form?: FormArmamento }) => {
  if(!form){
    return null;
  }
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
        <Text
          style={{
            flex: 1,
            padding: 3,
            fontWeight: "bold",
            backgroundColor: colors.colorSecondary,
          }}
        >
          {form.municao}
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
            color: "white",
            padding: 3,
            textAlign: "center",
            borderBottom: "1px solid black",
            fontWeight: "bold",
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
              fontSize: 10,
            }}
          >
            De 15 para pistola:
          </Text>
          <Text
            style={{
              flex: 1,
              padding: 3,
              fontWeight: "bold",
              backgroundColor: colors.colorSecondary,
            }}
          >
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
              fontSize: 10,
            }}
          >
            De 15 para carabina:
          </Text>
          <Text
            style={{
              flex: 1,
              padding: 3,
              fontWeight: "bold",
              backgroundColor: colors.colorSecondary,
            }}
          >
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
              fontSize: 10,
            }}
          >
            De 30 para carabina:
          </Text>
          <Text
            style={{
              flex: 1,
              padding: 3,
              fontWeight: "bold",
              backgroundColor: colors.colorSecondary,
            }}
          >
            {form?.qtCarabinaTrinta}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default function Armamento({ form }: { form?: FormArmamento }) {
  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>ARMAMENTO:</Text>
      <View style={{ padding: 5, flexDirection: "row", gap: 2 }}>
        <TabelaArmamento armamentoJson={form?.armamento?.toString()} />
        <TabelaMunicoes form={form} />
      </View>
    </View>
  );
}
