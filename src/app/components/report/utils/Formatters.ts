export const converterDataBr = (date: string, dias?: number) => {
  const data = new Date(date);
  if(dias){
    data.setDate(data.getDate() + dias);
  }
  return data.toLocaleDateString("pt-BR", {
    timeZone: "UTC",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};
export const setCaixaAlta = (str: string | undefined) => {
  if (str != undefined) {
    return str.toUpperCase();
  }
  return "";
};