import { FormTrocas } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { styles } from "../Styles";

const cabecalho = () => {
     return (
      <View style={styles.box} wrap={false}>
        <Text style={styles.titulo} >
          TROCAS DE SERVIÇOS:
        </Text>
      </View>
    );
}

export default function Trocas({ form }: { form?: FormTrocas }) {
  if (!form) {
    return cabecalho()
  }
  let arr = [];
  try {
    if (form.servidores) {
      arr = JSON.parse(form.servidores?.toString());
    }
  } catch (error) {
    return cabecalho();
  }
  if(!Array.isArray(arr) || arr.length === 0){return cabecalho()}

  return (
    <View style={styles.box}>
      <Text style={[styles.titulo]} wrap={false}>
        TROCAS DE SERVIÇOS:
      </Text>
      <View>
        <View style={[styles.linhaCabecalho, { fontSize: 9 }]}>
          <Text style={styles.coluna}>Substituto</Text>
          <Text style={styles.coluna}>Substituído</Text>
          <Text style={styles.coluna}>Horário de Entrada</Text>
          <Text style={styles.coluna}>Data de Entrada</Text>
          <Text style={styles.coluna}>Horário de Saída</Text>
          <Text style={[styles.coluna, {borderRight:0}]}>Data de Entrada</Text>
        </View>
        {arr.map((el: any, index: number) => (
          <View
            key={index}
            style={[
              styles.linha,
              index % 2 !== 0 ? styles.linhaOdd : {},
              { fontSize: 9 },
            ]}
          >
            <Text style={styles.coluna}>{el.substituto}</Text>
            <Text style={styles.coluna}>{el.substituido}</Text>
            <Text style={styles.coluna}>{el.entrada_horario}</Text>
            <Text style={styles.coluna}>{el.entrada_data}</Text>
            <Text style={styles.coluna}>{el.saida_horario}</Text>
            <Text style={[styles.coluna, {borderRight:0}]}>{el.saida_data}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
