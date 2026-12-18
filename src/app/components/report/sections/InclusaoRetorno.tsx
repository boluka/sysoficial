import { View, Text} from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { FormInclusaoRetorno } from "@/generated/prisma";
import { verificarValorString } from "../../../utils/Formatters";

const Cabecalho = () => {
    return (<View style={styles.box}><Text style={styles.titulo}>INCLUSÃO, EXCLUSÃO E RETORNO DE PRESOS EM TRÂNSITO:</Text></View>)
}

export default function InclusaoRetorno({form}: {form?: FormInclusaoRetorno}) {

    if(!form) {
        return <Cabecalho/>
    }
    return (
        <View style={styles.box} wrap={true}>
          <Text style={styles.titulo} wrap={false}>INCLUSÃO, EXCLUSÃO E RETORNO DE PRESOS EM TRÂNSITO:</Text>
          <View style={{ padding: 5, gap: 3 }}>
           
           <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '15%'}}>
                <Text >Inclusão:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '85%', fontSize: 10}}>
                <Text >{verificarValorString(form.inclusao)}</Text>
              </View>
            </View>
            
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '15%'}}>
                <Text >Retorno:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '85%', fontSize: 10}}>
                <Text >{verificarValorString(form.retorno)}</Text>
              </View>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '15%'}}>
                <Text >Exclusão:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '85%', fontSize: 10}}>
                <Text>{verificarValorString(form.exclusao)}</Text>
              </View>
            </View>
          </View>
        </View>
    )
}