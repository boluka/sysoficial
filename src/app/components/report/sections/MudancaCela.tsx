import { FormMudancaCelaOperacional } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { styles } from "../Styles";
import { verificarValorString } from "../../../utils/Formatters";

const Cabecalho = () => {
    return (<View style={styles.box}><Text style={styles.titulo}>MUDANÇA DE CELA OPERACIONAL:</Text></View>)
}

export default function MudancaCela({form}: {form?: FormMudancaCelaOperacional}) {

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
          <Text style={styles.titulo}>MUDANÇA DE CELA OPERACIONAL:</Text>
          <View>
            <View style={[styles.linhaCabecalho, {fontSize: 9}]}>
              <Text style={[styles.coluna, {width: '70%', borderBottom: '1px solid black'}]}>Origem:</Text>
              <Text style={[styles.coluna, {width: '30%', borderRight:0, borderBottom: '1px solid black' }]}>Destino:</Text>
            </View>
            <View style={[styles.linhaCabecalho, { fontSize: 9 }]}>
              <Text style={[styles.coluna, { flex: 1, }]}>Nome</Text>
              <Text style={[styles.coluna, { width: "10%" }]}>Pav</Text>
              <Text style={[styles.coluna, { width: "10%" }]}>Sol</Text>
              <Text style={[styles.coluna, { width: "10%" }]}>Cela</Text>
              <Text style={[styles.coluna, { width: "10%" }]}>Pav</Text>
              <Text style={[styles.coluna, { width: "10%" }]}>Sol</Text>
              <Text style={[styles.coluna, { borderRight: 0, width: "10%" }]}>
                Cela
              </Text>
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
                <Text style={[styles.coluna, { flex: 1 }]}>{el.nome}</Text>
                <Text style={[styles.coluna, { width: "10%" }]}>
                  {verificarValorString(el.de.pav)}
                </Text>
                <Text style={[styles.coluna, { width: "10%" }]}>
                  {verificarValorString(el.de.sol)}
                </Text>
                <Text style={[styles.coluna, { width: "10%" }]}>
                  {verificarValorString(el.de.cela)}
                </Text>
                <Text style={[styles.coluna, { width: "10%" }]}>
                  {verificarValorString(el.para.pav)}
                </Text>
                <Text style={[styles.coluna, { width: "10%" }]}>
                  {verificarValorString(el.para.sol)}
                </Text>
                <Text style={[styles.coluna, { borderRight: 0, width: "10%" }]}>
                  {verificarValorString(el.para.cela)}
                </Text>
              </View>
            ))}
          </View>
        </View>
    )
}