import { View, Text } from '@react-pdf/renderer';
import { styles } from '../../Styles';

interface TabelaArmamentoProps {
  armamentoJson?: string;
}

export const TabelaArmamento = ({ armamentoJson }: TabelaArmamentoProps) => {
  if (!armamentoJson) return <Text>Sem dados</Text>;

  let armamentos = [];
  try {
    armamentos = JSON.parse(armamentoJson);
  } catch (error) {
    return <Text>Erro ao carregar dados do armamento.</Text>;
  }

  if (!Array.isArray(armamentos) || armamentos.length === 0) return null;

  return (
    <View>
    <View style={styles.tabela}>
      {/* Cabeçalho da Tabela */}
      <View style={styles.linhaCabecalho}>
        <Text style={styles.coluna}>Tipo / Modelo</Text>
        <Text style={styles.coluna}>Numeração</Text>
      </View>
      {/* Linhas da Tabela */}
      {armamentos.map((item: any, index: number) => (
        <View key={index} style={[styles.linha, index % 2 !== 0 ? styles.linhaOdd : {}]}>
          <Text style={styles.coluna}>{item.tipo}</Text>
          <Text style={styles.coluna}>{item.num}</Text>
        </View>
      ))}
    </View>
    </View>
  );
};
