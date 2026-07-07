const prompt = require('prompt-sync')()

console.log('----- Ingresa a Nequi -----')
console.log()

const pinCorrecto = '3487'
let pinUsuario = prompt('Ingresa el PIN: ')

while (pinUsuario !== pinCorrecto) {
  console.log()
  console.log('❌ El PIN no es Correcto, intenta nuevamente')
  console.log()
  pinUsuario = prompt('Ingresa el PIN: ')
}

console.log()
console.log('Bienvenid@ a Nequi 🚀')
