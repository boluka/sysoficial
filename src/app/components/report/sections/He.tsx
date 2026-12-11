import { FormHe } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { styles } from "../Styles";

const cabecalho = () => {
    return (<View style={styles.box} wrap={false}><Text style={styles.titulo}>HORA EXTRA:</Text></View>)
}

export default function He({form}:{form?: FormHe}) {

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

    return (<View style={styles.box}>
          <Text style={styles.titulo} wrap={false}>HORA EXTRA:</Text>
          <View>
            <View style={[styles.linhaCabecalho]}>
              <Text style={[styles.coluna, {flexGrow: 1}]}>Nome</Text>
              <Text style={[styles.coluna, {flexGrow: 1}]}>Início</Text>
              <Text style={[styles.coluna, {flexGrow: 1, borderRight: 0}]}>Término</Text>
            </View>
            {arr.map(
                (el: any, index: number) => (
                  <View
                    key={index}
                    style={[
                      styles.linha,
                      index % 2 !== 0 ? styles.linhaOdd : {},
                      { fontSize: 9 },
                    ]}
                  >
                    <Text style={[styles.coluna, {flexGrow: 1}]}>{el.servidor}</Text>
                    <Text style={[styles.coluna, {flexGrow: 1}]}>{el.inicio}</Text>
                    <Text style={[styles.coluna, {flexGrow: 1, borderRight: 0}]}>{el.termino}</Text>
                  </View>
                ),
              )}
          </View>
        </View>)
}