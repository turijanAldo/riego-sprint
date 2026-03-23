// Riego: litros de agua al dia para cada bancal del huerto
const LITROS_M2 = {
  tomate: 5,
  lechuga: 3,
  pimiento: 4,
  calabaza: 7,
  judia: 4,
  haba: 3,
  acelga: 2,
  ajo: 2,
};
const CALOR = 30; // grados a partir de los que se riega mas

function litrosPorDia(cultivo, m2, temperatura = 20) {
  const base = LITROS_M2[cultivo];
  if (base === undefined) throw new Error('Cultivo desconocido: ' + cultivo);
  if (!(m2 > 0)) throw new Error('Metros no validos: ' + m2);
  let litros = base * m2;
  if (temperatura > CALOR) litros = Math.round(litros * 1.2);
  return litros;
}

function litrosPorSemana(cultivo, m2, temperatura) {
  return litrosPorDia(cultivo, m2, temperatura) * 7;
}

module.exports = { litrosPorDia, litrosPorSemana };

if (require.main === module) {
  const [cultivo, m2, temperatura] = process.argv.slice(2);
  const t = temperatura === undefined ? 20 : Number(temperatura);
  console.log(litrosPorDia(cultivo, Number(m2), t) + ' litros al dia');
  console.log(litrosPorSemana(cultivo, Number(m2), t) + ' litros a la semana');
}
