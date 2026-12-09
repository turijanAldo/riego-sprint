const assert = require('node:assert');
const { litrosPorDia } = require('./riego');

let n = 0;
const igual = (real, esperado) => { assert.strictEqual(real, esperado); n++; };
process.on('exit', (codigo) => { if (codigo === 0) console.log('OK: ' + n + ' pruebas'); });

igual(litrosPorDia('tomate', 10), 50);
igual(litrosPorDia('lechuga', 4), 12);
assert.throws(() => litrosPorDia('cactus', 1)); n++;
igual(litrosPorDia('pimiento', 5), 20);
assert.throws(() => litrosPorDia('tomate', 0)); n++;
igual(litrosPorDia('tomate', 10, 35), 60);
igual(litrosPorDia('calabaza', 2), 14);
igual(litrosPorDia('judia', 5), 20);
igual(litrosPorDia('haba', 2), 6);
igual(require('./riego').litrosPorSemana('tomate', 10, 35), 420);
igual(litrosPorDia('acelga', 5), 10);
igual(litrosPorDia('ajo', 10), 20);
