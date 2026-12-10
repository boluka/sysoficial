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
  <View style={styles.box} wrap={true} minPresenceAhead={0}>
    <Text style={styles.titulo}>EQUIPE PLANTONISTA:</Text>

    {/* Container principal em COLUMN (quebra livremente entre os filhos) */}
    <View style={{ flexDirection: "column", paddingVertical:5, paddingHorizontal: 15, gap: 5}} wrap={true}>
      
      {/* Linha 1: Chefe de Equipe | Responsável PV I */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Chefe de Equipe:</Text>
          <Text style={styleLocal.valor}>{form?.chefeEquipe}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Responsável PV I:</Text>
          <Text style={styleLocal.valor}>{form?.responsavelPv1 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 2: Aux. de Equipe | Corredor PV I (1) */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Aux. de Equipe:</Text>
          <Text style={styleLocal.valor}>{form?.auxChefe || "N/C"}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Corredor PV I:</Text>
          <Text style={styleLocal.valor}>{arrCorredorPv1?.person1 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 3: Portaria Principal | Corredor PV I (2) */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Portaria Principal:</Text>
          <Text style={styleLocal.valor}>{form?.portariaPrinc || "N/C"}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Corredor PV I:</Text>
          <Text style={styleLocal.valor}>{arrCorredorPv1?.person2 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 4: Aux. de Portaria 1 | Corredor PV I (3) */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Aux. de Portaria 1:</Text>
          <Text style={styleLocal.valor}>{form?.auxPort1 || "N/C"}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Corredor PV I:</Text>
          <Text style={styleLocal.valor}>{arrCorredorPv1?.person3 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 5: Aux. de Portaria 2 | Corredor PV I (4) */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Aux. de Portaria 2:</Text>
          <Text style={styleLocal.valor}>{form?.auxPort2 || "N/C"}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Corredor PV I:</Text>
          <Text style={styleLocal.valor}>{arrCorredorPv1?.person4 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 6: Passarela Principal | Responsável PV II */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={[styleLocal.titulo, { fontSize: 10 }]}>Passarela Principal:</Text>
          <Text style={styleLocal.valor}>{form?.passarelaPrinc || "N/C"}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Responsável PV II:</Text>
          <Text style={styleLocal.valor}>{form?.responsavelPv2 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 7: Escola/Padaria | Corredor PV II (1) */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Escola/Padaria:</Text>
          <Text style={styleLocal.valor}>{form?.escolaPadaria || "N/C"}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Corredor PV II:</Text>
          <Text style={styleLocal.valor}>{arrCorredorPv2?.person1 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 8: Trabalho/Crina | Corredor PV II (2) */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Trabalho/Crina:</Text>
          <Text style={styleLocal.valor}>{form?.trabalhoCrina || "N/C"}</Text>
        </View>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Corredor PV II:</Text>
          <Text style={styleLocal.valor}>{arrCorredorPv2?.person2 || "N/C"}</Text>
        </View>
      </View>

      {/* Linha 9: Vazio na esquerda | Corredor PV II (3) */}
      <View style={{ flexDirection: "row", justifyContent: "flex-end" }} wrap={false}>
        <View style={styleLocal.linha}>
          <Text style={styleLocal.titulo}>Corredor PV II:</Text>
          <Text style={styleLocal.valor}>{arrCorredorPv2?.person3 || "N/C"}</Text>
        </View>
      </View>

    </View>

    {/* Bloco Demais Auxiliares */}
    <View style={{ padding: 5 }} wrap={true}>
      <View style={{ flexDirection: "row", marginBottom: 10, justifyContent: "flex-start" }} wrap={false}>
        <Text style={[styleLocal.titulo, { width: "90%", textAlign: "center" }]}>
          Demais auxiliares:
        </Text>
      </View>
      <View
        wrap={true}
        style={{
          borderWidth: 1,
          borderColor: colors.colorPrimary,
          alignSelf: "flex-start",
          width: "90%",
          padding: 3,
        }}
      >
        <Text style={{ fontSize: 10 }}>{form?.demaisAux}</Text>
      </View>
    </View>
  </View>
);

  // return (
  //   <View style={styles.box} wrap={true} minPresenceAhead={0}>
  //     <Text style={styles.titulo}>EQUIPE PLANTONISTA:</Text>
  //     <View
  //       style={{
  //         flexDirection: "row",
  //         alignItems: "flex-start",
  //         padding: 5,
  //         justifyContent: "space-evenly",
  //       }}
  //     >
  //       <View style={styleLocal.tabela} wrap={true}>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Chefe de Equipe:</Text>
  //           <Text style={styleLocal.valor}>{form?.chefeEquipe}</Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Aux. de Equipe:</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.auxChefe !== "" ? form?.auxChefe : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Portaria Principal:</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.portariaPrinc !== "" ? form?.portariaPrinc : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Aux. de Portaria 1:</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.auxPort1 !== "" ? form?.auxPort1 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Aux. de Portaria 2:</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.auxPort2 !== "" ? form?.auxPort2 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={[styleLocal.titulo, { fontSize: 10 }]}>
  //             Passarela Principal:
  //           </Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.passarelaPrinc !== "" ? form?.passarelaPrinc : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Escola/Padaria:</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.escolaPadaria !== "" ? form?.escolaPadaria : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Trabalho/Crina</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.trabalhoCrina !== "" ? form?.trabalhoCrina : "N/C"}
  //           </Text>
  //         </View>
  //       </View>
  //       <View style={styleLocal.tabela} wrap={true}>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Responsável PV I:</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.responsavelPv1 !== "" ? form?.responsavelPv1 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Corredor PV I:</Text>
  //           <Text style={styleLocal.valor}>
  //             {arrCorredorPv1.person1 !== "" ? arrCorredorPv1.person1 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Corredor PV I:</Text>
  //           <Text style={styleLocal.valor}>
  //             {arrCorredorPv1.person2 !== "" ? arrCorredorPv1.person2 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Corredor PV I:</Text>
  //           <Text style={styleLocal.valor}>
  //             {arrCorredorPv1.person3 !== "" ? arrCorredorPv1.person3 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Corredor PV I:</Text>
  //           <Text style={styleLocal.valor}>
  //             {arrCorredorPv1.person4 !== "" ? arrCorredorPv1.person4 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Responsável PV II:</Text>
  //           <Text style={styleLocal.valor}>
  //             {form?.responsavelPv2 !== "" ? form?.responsavelPv2 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Corredor PV II:</Text>
  //           <Text style={styleLocal.valor}>
  //             {arrCorredorPv2.person1 !== "" ? arrCorredorPv2.person1 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Corredor PV II:</Text>
  //           <Text style={styleLocal.valor}>
  //             {arrCorredorPv2.person2 !== "" ? arrCorredorPv2.person2 : "N/C"}
  //           </Text>
  //         </View>
  //         <View style={styleLocal.linha}>
  //           <Text style={styleLocal.titulo}>Corredor PV II:</Text>
  //           <Text style={styleLocal.valor}>
  //             {arrCorredorPv2.person3 !== "" ? arrCorredorPv2.person3 : "N/C"}
  //           </Text>
  //         </View>
  //       </View>
  //     </View>
  //     <View style={{padding: 5}} wrap={true}>
  //       <View style={{flexDirection: 'row', marginBottom: 10, justifyContent: 'flex-start'}}>
  //         <Text style={[styleLocal.titulo, {width: '90%',textAlign: "center" }]}>Demais auxiliares:
  //       </Text>
  //       </View>
  //       <View style={{borderWidth: 1, borderColor: colors.colorPrimary, alignSelf: 'flex-start', width: '90%', padding: 3 }}>
  //         <Text style={{fontSize: 10}}>{form?.demaisAux}</Text>
  //       </View>
  //     </View>
  //   </View>
  // );
}
