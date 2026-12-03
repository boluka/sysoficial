import { FormRecebimento } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { styles } from "../Styles";

export default function Recebimento({form}: {form?: FormRecebimento}) {

    return (
       <View style={styles.box}>
        <Text style={styles.titulo}>Recebimento</Text>
       </View>
    )
}   