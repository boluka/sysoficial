import { StyleSheet } from "@react-pdf/renderer";

export const colors = {
 colorPrimary: '#6B6B6B',
 colorSecondary: '#D9D9D9'
}


export const styles = StyleSheet.create({

  page: {
    fontFamily:['Helvetica', 'Courier'],
    paddingHorizontal: 32,
    paddingTop: 10,
    fontSize: 11,
    lineHeight: 1.6,
    color: "#3f3f46",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e4e7",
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
    alignSelf: 'center',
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
    border: '1 solid black',
  }
});
