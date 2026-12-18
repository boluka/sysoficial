import { View, Text} from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { FormDadosFinais } from "@/generated/prisma";
import { verificarValorString } from "../../../utils/Formatters";

const Cabecalho = () => {
    return (<View style={styles.box}><Text style={styles.titulo}>DADOS FINAIS:</Text></View>)
}

export default function DadosFinais({form}: {form?: FormDadosFinais}) {

    if(!form) {
        return <Cabecalho/>
    }
    return (
        <View style={styles.box} wrap={true}>
          <Text style={styles.titulo} wrap={false}>DADOS FINAIS:</Text>
          <View style={{ padding: 5, gap: 3 }}>
           
           <View style={{alignItems: 'stretch', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary}}>
                <Text >Mandado de intimação de sentença: </Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, fontSize: 10}}>
                <Text>{verificarValorString(form.mandado_intimacao)}</Text>
              </View>
            </View>
            
            <View style={{alignItems: 'stretch', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary}}>
                <Text >Carta precatória:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, fontSize: 10}}>
                <Text >{verificarValorString(form.carta_precatoria)}</Text>
              </View>
            </View>
            <View style={{alignItems: 'stretch', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary}}>
                <Text >Informações:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, fontSize: 10}}>
                <Text>{verificarValorString(form.informacoes)}</Text>
              </View>
            </View>
            <View style={{alignItems: 'stretch', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary}}>
                <Text >Atividades laborais:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, fontSize: 10}}>
                <Text>{verificarValorString(form.atividades_laborais)}</Text>
              </View>
            </View>
            <View style={{alignItems: 'stretch', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary}}>
                <Text >Documentos e pertences de preso:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, fontSize: 10}}>
                <Text>{verificarValorString(form.documentos_presos)}</Text>
              </View>
            </View>
            <View style={{alignItems: 'stretch', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary}}>
                <Text >Repasse de documentos:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, fontSize: 10}}>
                <Text>{verificarValorString(form.repasse_documentos)}</Text>
              </View>
            </View>
            <View style={{alignItems: 'stretch', lineHeight: 0, gap:2}} wrap={false}>
              <View style={{padding:3, fontWeight: 'bold', backgroundColor: colors.colorSecondary}}>
                <Text >Guarda externa:</Text>
              </View>
              <View style={{padding:3, borderColor: colors.colorPrimary, borderWidth: 1, fontSize: 10}}>
                <Text>{verificarValorString(form.guarda_externa)}</Text>
              </View>
            </View>
          </View>
        </View>
    )
}