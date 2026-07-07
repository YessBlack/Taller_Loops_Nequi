const movimientos = [
  {
    tipo: "recarga",
    valor: 50000,
  },
  {
    tipo: "recarga",
    valor: 0,
  },
  {
    tipo: "comercio",
    valor: -12000,
  },
  {
    tipo: "retiro",
    valor: -30000,
  },
];

let i = 0

for (let i = 0; i < movimientos.length; i++) {
  const movimiento = movimientos[i];

  if (movimiento.valor === 0) continue

  if (movimiento.tipo === "comercio") {
    console.log('El movimiento ', movimiento.valor, 'esta en la posición ', i)
    break;
  }
}
