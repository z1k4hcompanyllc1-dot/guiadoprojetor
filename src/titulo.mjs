// O Google corta o título perto de 60 letras: a marca só entra quando cabe.
export const tituloCompleto = (titulo, marca, max = 60) => {
  if (titulo.includes(marca)) return titulo;
  const inteiro = `${titulo} | ${marca}`;
  return inteiro.length <= max ? inteiro : titulo;
};
