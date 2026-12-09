import { FormEquipe } from "@/generated/prisma";
import { View, Text, StyleSheet } from "@react-pdf/renderer";
import { colors, styles } from "../Styles";

const styleLocal = StyleSheet.create({
  titulo: {
    backgroundColor: colors.colorSecondary,
    padding: 3,
    lineHeight: 0,
    fontWeight: "bold",
    width: 105,
  },
  valor: {
    fontSize: 10,
    width: 100,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    lineHeight: 0,
    gap: 4,
  },
  tabela: {
    flexDirection: "column",
    gap: 5,
    padding: 5,
  },
});

export default function Equipe({ form }: { form?: FormEquipe }) {
  if (!form)
    return (
      <View style={styles.box}>
        <Text style={styles.titulo}>EQUIPE PLANTONISTA:</Text>
      </View>
    );
  let arrCorredorPv1;
  let arrCorredorPv2;
  try {
    if (form.corredorPv1)
      arrCorredorPv1 = JSON.parse(form.corredorPv1.toString());
    if (form.corredorPv2)
      arrCorredorPv2 = JSON.parse(form.corredorPv2?.toString());
  } catch (error) {
    return <Text>Erro ao carregar dados do armamento.</Text>;
  }

  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>EQUIPE PLANTONISTA:</Text>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: "flex-start",
          padding: 5,
          justifyContent: "space-evenly",
        }}
      >
        <View style={styleLocal.tabela}>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Chefe de Equipe:</Text>
            <Text style={styleLocal.valor}>{form?.chefeEquipe}</Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Aux. de Equipe:</Text>
            <Text style={styleLocal.valor}>
              {form?.auxChefe !== "" ? form?.auxChefe : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Portaria Principal:</Text>
            <Text style={styleLocal.valor}>
              {form?.portariaPrinc !== "" ? form?.portariaPrinc : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Aux. de Portaria 1:</Text>
            <Text style={styleLocal.valor}>
              {form?.auxPort1 !== "" ? form?.auxPort1 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Aux. de Portaria 2:</Text>
            <Text style={styleLocal.valor}>
              {form?.auxPort2 !== "" ? form?.auxPort2 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={[styleLocal.titulo, { fontSize: 10 }]}>
              Passarela Principal:
            </Text>
            <Text style={styleLocal.valor}>
              {form?.passarelaPrinc !== "" ? form?.passarelaPrinc : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Escola/Padaria:</Text>
            <Text style={styleLocal.valor}>
              {form?.escolaPadaria !== "" ? form?.escolaPadaria : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Trabalho/Crina</Text>
            <Text style={styleLocal.valor}>
              {form?.trabalhoCrina !== "" ? form?.trabalhoCrina : "N/C"}
            </Text>
          </View>
        </View>
        <View style={styleLocal.tabela}>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Responsável PV I:</Text>
            <Text style={styleLocal.valor}>
              {form?.responsavelPv1 !== "" ? form?.responsavelPv1 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Corredor PV I:</Text>
            <Text style={styleLocal.valor}>
              {arrCorredorPv1.person1 !== "" ? arrCorredorPv1.person1 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Corredor PV I:</Text>
            <Text style={styleLocal.valor}>
              {arrCorredorPv1.person2 !== "" ? arrCorredorPv1.person2 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Corredor PV I:</Text>
            <Text style={styleLocal.valor}>
              {arrCorredorPv1.person3 !== "" ? arrCorredorPv1.person3 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Corredor PV I:</Text>
            <Text style={styleLocal.valor}>
              {arrCorredorPv1.person4 !== "" ? arrCorredorPv1.person4 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Responsável PV II:</Text>
            <Text style={styleLocal.valor}>
              {form?.responsavelPv2 !== "" ? form?.responsavelPv2 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Corredor PV II:</Text>
            <Text style={styleLocal.valor}>
              {arrCorredorPv2.person1 !== "" ? arrCorredorPv2.person1 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Corredor PV II:</Text>
            <Text style={styleLocal.valor}>
              {arrCorredorPv2.person2 !== "" ? arrCorredorPv2.person2 : "N/C"}
            </Text>
          </View>
          <View style={styleLocal.linha}>
            <Text style={styleLocal.titulo}>Corredor PV II:</Text>
            <Text style={styleLocal.valor}>
              {arrCorredorPv2.person3 !== "" ? arrCorredorPv2.person3 : "N/C"}
            </Text>
          </View>
        </View>
      </View>
      <View style={{padding: 5}}>
        <View style={{flexDirection: 'row', marginBottom: 10, justifyContent: 'flex-start'}}>
          <Text style={[styleLocal.titulo, {width: '90%',textAlign: "center" }]}>Demais auxiliares:
        </Text>
        </View>
        <View style={{borderWidth: 1, borderColor: colors.colorPrimary, alignSelf: 'flex-start', width: '90%', padding: 3 }}>
          <Text style={{fontSize: 10}}>{form?.demaisAux}</Text>
        </View>
      </View>
    </View>
  );
}
