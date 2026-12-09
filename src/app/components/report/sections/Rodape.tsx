import { View, Text } from "@react-pdf/renderer";
import { styles } from "../Styles";

export default function Rodape() {
    return (
        <View style={styles.footer} fixed>
          <Text>
            RUA INDIANÁPOLIS, S/N - BR 262 - KM 08 - JARDIM NOROESTE - CEP
            79045-120 - TEL (67) 3901-3447
          </Text>
          <Text
          style={{lineHeight: 0}}
            render={({ pageNumber, totalPages }) =>
              `Página ${pageNumber} / ${totalPages}`
            }
          />
        </View>
    )
}