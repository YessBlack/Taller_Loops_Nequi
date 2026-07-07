const prompt = require('prompt-sync')()

let opcion = "";

do {
  console.log("\n========== MENU NEQUI ==========");
  console.log("1. Ver saldo");
  console.log("2. Enviar dinero");
  console.log("3. Recargar");
  console.log("0. Salir");

  opcion = prompt("\nSeleccione una opción: ");
  console.log()

  if (!['1', '2', '3', '0'].includes(opcion)) {
    console.log('❌ Esta opción no es valida, intenta de nuevo')
    console.log()
    continue
  }

} while (opcion !== "0");
