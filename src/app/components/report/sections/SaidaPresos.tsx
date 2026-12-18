import {  FormSaidaPresos } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { styles } from "../Styles";
import { verificarValorString } from "../../../utils/Formatters";

const Cabecalho = () => {
    return (<View style={styles.box}><Text style={styles.titulo}>SAÍDA DE PRESOS:</Text></View>)
}

export default function SaidaPresos({ form }: { form?: FormSaidaPresos }) {
    if(!form){
        return <Cabecalho/>
    }
    let arr: [] = []
    try {
        if(form.presos){
            arr = JSON.parse(form.presos.toString())
        }
    } catch (error) {
        return <Cabecalho/>
    }
    if(!Array.isArray(arr) || arr.length === 0){
        return <Cabecalho/>
    }

    return (
    <View style={styles.box}>
      <Text style={styles.titulo}>SAÍDA DE PRESOS:</Text>
      <View>
        <View style={[styles.linhaCabecalho, { fontSize: 9 }]}>
          <Text style={[styles.coluna, {flex: 1}]}>Nome</Text>
          <Text style={[styles.coluna, { flex: 1 }]}>Documento</Text>
          <Text style={styles.coluna}>Destino</Text>
          <Text style={[styles.coluna, { borderRight: 0 }]}>Autorizado</Text>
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
            <Text style={[styles.coluna, {flex: 1}]}>{verificarValorString(el.nome)}</Text>
            <Text style={[styles.coluna, { flex: 1}]}>{verificarValorString(el.documento)}</Text>
            <Text style={[styles.coluna]}>{verificarValorString(el.destino)}</Text>
            <Text style={[styles.coluna, { borderRight: 0 }]}>
              {verificarValorString(el.autorizado)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
