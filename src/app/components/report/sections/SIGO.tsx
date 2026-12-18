import { View, Text} from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { FormSigo } from "@/generated/prisma";
import { verificarValorString } from "../../../utils/Formatters";

const Cabecalho = () => {
    return (<View style={styles.box}><Text style={styles.titulo}>DADOS ADICIONAIS DO SIGO:</Text></View>)
}

export default function Sigo({form}: {form?: FormSigo}) {

    if(!form) {
        return <Cabecalho/>
    }
    return (
        <View style={styles.box} wrap={true}>
          <Text style={styles.titulo}>DADOS ADICIONAIS DO SIGO:</Text>
          <View style={{ padding: 5, gap: 3 }}>
           
           <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '20%'}}>
                <Text >SIGO:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '80%', fontSize: 10}}>
                <Text >{verificarValorString(form.sigo)}</Text>
              </View>
            </View>
            
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '20%'}}>
                <Text >Prisão Domiciliar: </Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '80%', fontSize: 10}}>
                <Text >{verificarValorString(form.prisao_domiciliar)}</Text>
              </View>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '20%'}}>
                <Text >Vistoria em cela:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '80%', fontSize: 10}}>
                <Text>{verificarValorString(form.vistoria_cela)}</Text>
              </View>
            </View>
            
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '20%'}}>
                <Text>Comunicados: </Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '80%', fontSize: 10}}>
                <Text >{verificarValorString(form.comunicados)} </Text>
              </View>
            </View>
          </View>
        </View>
    )
}