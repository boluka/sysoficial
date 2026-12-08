import { View, Text} from "@react-pdf/renderer";
import { colors, styles } from "../../Styles";
import { TabelaArmamento } from "./TabelaArmamento";
import { FormArmamento } from "@/generated/prisma";
import TabelaMunicoes from "./TabelaMunicoes";

export default function Armamento({form}: {form?: FormArmamento} ) {
    return (<View style={styles.box}>
          <Text style={styles.titulo}>ARMAMENTO:</Text>
          <View style={{ padding: 5, flexDirection: "row", gap: 2 }}>
            <TabelaArmamento
              armamentoJson={form?.armamento?.toString()}
            />
            <TabelaMunicoes form={form}/>
          </View>
        </View>)
}