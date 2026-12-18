import { FormRevezamento } from "@/generated/prisma";
import { View, Text } from "@react-pdf/renderer";
import { colors, styles } from "../Styles";
import { verificarValorString } from "../../../utils/Formatters";

interface Turno {
  horario: string;
  portaria: string;
  pavilhaoUm: string;
  pavilhaoDois: string;
  monitoramento: string;
  ronda: string;
  rondaAlternadaMonitor: boolean;
}

const verificarRondaAlternada = (bol: boolean) => {
  if (bol) {
    return `X`;
  }
  return null;
};

const Cabecalho = () => {
  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>REVEZAMENTO NOTURNO:</Text>
    </View>
  );
};

const Bloco = ({turno, numTurno}: {turno: Turno, numTurno: number}) => {
  return (
    <View
      style={{
        padding: 3,
        borderColor: colors.colorPrimary,
        borderWidth: 1,
        alignSelf: "flex-start",
        gap: 2,
        width: "50%",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Text
          style={{
            backgroundColor: colors.colorPrimary,
            color: "white",
            fontWeight: "bold",
            lineHeight: 0,
            padding: 3,
            width: "40%",
            textAlign: "center",
          }}
        >
          {`${numTurno}º TURNO:`}
        </Text>
        <Text
          style={{
            lineHeight: 0,
            width: "60%",
            backgroundColor: colors.colorSecondary,
            padding: 3,
            fontWeight: "bold",
            fontSize: 10,
            textAlign: "center",
          }}
        >{`Horário: ${turno.horario}`}</Text>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Text
          style={{
            width: "40%",
            backgroundColor: colors.colorSecondary,
            lineHeight: 0,
            padding: 3,
            fontWeight: "bold",
          }}
        >
          Portaria:
        </Text>
        <View
          style={{
            width: "60%",
            lineHeight: 0,
            border: "1px solid black",
            padding: 2,
          }}
        >
          <Text>{verificarValorString(turno.portaria)}</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Text
          style={{
            width: "40%",
            backgroundColor: colors.colorSecondary,
            lineHeight: 0,
            padding: 3,
            fontWeight: "bold",
          }}
        >
          Pavilhão I:
        </Text>
        <View
          style={{
            width: "60%",
            lineHeight: 0,
            border: "1px solid black",
            padding: 2,
          }}
        >
          <Text>{verificarValorString(turno.pavilhaoUm)}</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Text
          style={{
            width: "40%",
            backgroundColor: colors.colorSecondary,
            lineHeight: 0,
            padding: 3,
            fontWeight: "bold",
          }}
        >
          Pavilhão II:
        </Text>
        <View
          style={{
            width: "60%",
            lineHeight: 0,
            border: "1px solid black",
            padding: 2,
          }}
        >
          <Text>{verificarValorString(turno.pavilhaoDois)}</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Text
          style={{
            width: "40%",
            backgroundColor: colors.colorSecondary,
            lineHeight: 0,
            padding: 3,
            fontWeight: "bold",
          }}
        >
          Monitoramento:
        </Text>
        <View
          style={{
            width: "60%",
            lineHeight: 0,
            border: "1px solid black",
            padding: 2,
          }}
        >
          <Text>{verificarValorString(turno.monitoramento)}</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Text
          style={{
            width: "40%",
            backgroundColor: colors.colorSecondary,
            lineHeight: 0,
            padding: 3,
            fontWeight: "bold",
          }}
        >
          Ronda:
        </Text>
        <View
          style={{
            width: "60%",
            lineHeight: 0,
            border: "1px solid black",
            padding: 2,
          }}
        >
          <Text>{verificarValorString(turno.ronda)}</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <View
          style={{
            width: "7%",
            lineHeight: 0,
            border: "1px solid black",
            padding: 1,
          }}
        >
          <Text style={{ textAlign: "center", fontWeight: "bold", height: 13 }}>
            {verificarRondaAlternada(turno.rondaAlternadaMonitor)}
          </Text>
        </View>
        <Text
          style={{
            width: "93%",
            backgroundColor: colors.colorSecondary,
            lineHeight: 0,
            padding: 3,
            fontSize: 10,
            textAlign: "center",
          }}
        >
          Ronda alternada com Monitoramento.
        </Text>
      </View>
    </View>
  );
};

export default function Revezamento({ form }: { form?: FormRevezamento }) {
  if (!form) {
    return <Cabecalho/>;
  }
  let primeiroTurno;
  let segundoTurno;
  let terceiroTurno;
  let quartoTurno;
  try {
    if (form.primeiro_turno) {
      primeiroTurno = JSON.parse(form.primeiro_turno.toString());
    }
    if (form.segundo_turno) {
      segundoTurno = JSON.parse(form.segundo_turno.toString());
    }
    if (form.terceiro_turno) {
      terceiroTurno = JSON.parse(form.terceiro_turno.toString());
    }
    if (form.quarto_turno) {
      quartoTurno = JSON.parse(form.quarto_turno.toString());
    }
  } catch (error) {
    return <Cabecalho/>;
  }

  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>REVEZAMENTO NOTURNO:</Text>
      <View style={{ flexWrap: "wrap", height: 292 }}>
        <Bloco turno={primeiroTurno} numTurno={1}/>
        <Bloco turno={segundoTurno} numTurno={2}/>
        <Bloco turno={terceiroTurno} numTurno={3}/>
        <Bloco turno={quartoTurno} numTurno={4}/>
      </View>
    </View>
  );
}
