import { View, Text} from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { FormRotinaDiaria } from "@/generated/prisma";
import { verificarValorString } from "../../../utils/Formatters";

const Cabecalho = () => {
    return (<View style={styles.box}><Text style={styles.titulo}>ROTINA DIÁRIA:</Text></View>)
}

export default function Rotina({form}: {form?: FormRotinaDiaria}) {

    if(!form) {
        return <Cabecalho/>
    }
    return (
        <View style={styles.box} wrap={true}>
          <Text style={styles.titulo}>ROTINA DIÁRIA:</Text>
          <View style={{ padding: 5, gap: 3 }}>
            <View
              style={{
                padding: 3,
                lineHeight: 0,
                borderColor: colors.colorPrimary,
                borderWidth: 1,
              }}
            >
              <Text>{verificarValorString(form.rotina)}</Text>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '17%'}}>
                <Text >Pavilhão 1: </Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '83%', fontSize: 10}}>
                <Text >{verificarValorString(form.pavilhao_um)}</Text>
              </View>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '17%'}}>
                <Text >Pavilhão 2: </Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '83%', fontSize: 10}}>
                <Text>{verificarValorString(form.pavilhao_dois)}</Text>
              </View>
            </View>
            
            <View style={{flexDirection: 'row', alignItems: 'center', lineHeight: 0, gap:2}}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary, width: '17%'}}>
                <Text>Alimentação: </Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, width: '83%', fontSize: 10}}>
                <Text >{verificarValorString(form.alimentacao)}</Text>
              </View>
            </View>
          </View>
        </View>
    )
}