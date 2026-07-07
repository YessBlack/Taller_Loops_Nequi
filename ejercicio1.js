const movimientos = [100000, 400000, -200000, 10000, -5000, -15000]

let total = 0
let cantidadRetiros = 0

for (let i = 0; i < movimientos.length; i++) {
  if (movimientos[i] < 0) {
    cantidadRetiros++
  }

  total += movimientos[i]
}

console.log('------- MOVIMIENTOS DE TU CUENTA EN EL MES -------')
console.log('Cantidad de Movimientos: ', movimientos.length)
console.log('Cantidad de Retiros: ', cantidadRetiros)
console.log("Saldo Total: ", total)
