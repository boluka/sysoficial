export const converterDataBrLongo = (date: string, dias?: number) => {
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

export const converterDateTimeBr = (date: Date) => {
  return date.toLocaleString("pt-BR");
}

export const converterDataISO = (data: string) => {
  return data.split("/").reverse().join("-");
};
export const converterDataBr = (date: string) => {
  return new Date(date).toLocaleDateString('pt-BR', {timeZone: 'UTC'});
}
export const setCaixaAlta = (str: string | undefined) => {
  if (str != undefined) {
    return str.toUpperCase();
  }
  return "";
};
export const verificarValorString = (str: string | null): string =>{
  if(str && str.length > 0){
    return str
  }
  return "N/C"
}