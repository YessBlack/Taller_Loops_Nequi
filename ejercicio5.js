const usuarios = [
  {
    nombre: "Angélica",
    movimientos: [100000, -25000, -50000, 30000],
  },
  {
    nombre: "Bryan",
    movimientos: [200000, -10000, -35000, 50000],
  },
  {
    nombre: "Diego",
    movimientos: [150000, -5000, -20000, 10000],
  },
];

console.log("========== RESUMEN DE MOVIMIENTOS POR USUARIO ==========");

for (const usuario of usuarios) {
  let totalUsuario = 0

  for (const movimiento of usuario.movimientos) {
    totalUsuario += movimiento
  }

  console.log(`El saldo total de ${usuario.nombre} es: $ ${totalUsuario}`);
}
