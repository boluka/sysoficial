import { StyleSheet } from "@react-pdf/renderer";

export const colors = {
  colorPrimary: "#6B6B6B",
  colorSecondary: "#D9D9D9",
};

export const styles = StyleSheet.create({
  page: {
    fontFamily: ["Helvetica", "Courier"],
    paddingHorizontal: 32,
    paddingTop: 10,
    fontSize: 11,
    lineHeight: 1.6,
    color: "#3f3f46",
    paddingBottom: 60
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e4e7",
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 30,
    right: 30,
    height: 30,
    borderTopWidth: 1,
    borderTopColor: '#cccccc',
    paddingTop: 5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    fontSize: 9,
    color: '#666666',
  },
  logoContainer: {
    width: 120,
    height: 80,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  logoImagemGovMS: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  logoImagemPoliciaPenal: {
    alignSelf: "center",
    width: "85%",
    height: "85%",
    objectFit: "contain",
  },
  titulo: {
    fontSize: 11,
    lineHeight: 0,
    paddingVertical: 3,
    backgroundColor: colors.colorPrimary,
    textAlign: "center",
    fontWeight: "bold",
    color: "#ffffff",
  },
  box: {
    margin: 5,
    border: "1 solid black",
  },
  tabela: {
    alignSelf: 'flex-start',
    fontSize: 10,
    borderLeft: '1px solid black',
    borderTop: '1px solid black',
    borderBottom: '1px solid black'
  },
  coluna: {
    width: 120,
    padding: 2,
    borderRight: '1px solid black',
    textAlign: 'center'

  },
  linhaOdd: {
    backgroundColor: colors.colorSecondary
  },
  linha: {
    lineHeight: 0,
    flexDirection: "row",
  },
  linhaCabecalho: {
    fontWeight: 'bold',
    flexDirection: "row",
    alignItems: 'center',
    lineHeight: 0,
    backgroundColor: colors.colorSecondary,
  }
});
