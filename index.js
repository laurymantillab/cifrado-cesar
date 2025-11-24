const fs = require('fs');
const readline = require('readline');

const alfabeto = [
  'a','b','c','d','e','f','g','h','i','j',
  'k','l','m','n','o','p','q','r','s','t',
  'u','v','w','x','y','z'
];

function cifradoCesar(texto, desplazamiento) {
  let resultado = '';
  texto = texto.toLowerCase();

  for (let i = 0; i < texto.length; i++) {
    let letra = texto[i];
    let posicion = alfabeto.indexOf(letra);

    if (posicion === -1) {
      
      resultado += letra;
    } else {
      
      let nuevaPos = (posicion + desplazamiento) % alfabeto.length;
      resultado += alfabeto[nuevaPos];
    }
  }
  return resultado;
}


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question('Escribe una palabra para cifrar: ', (palabra) => {
  rl.question('Escribe el desplazamiento (número): ', (num) => {
    const desplazamiento = parseInt(num);
    const palabraCifrada = cifradoCesar(palabra, desplazamiento);

    console.log("---------------------------------");
    console.log("PALABRA ORIGINAL:", palabra);
     console.log("---------------------------------");
    console.log("PALABRA CIFRADA :", palabraCifrada);
    console.log("---------------------------------");

    
    fs.writeFileSync('salida.txt',
      "Palabra original: " + palabra + "\nPalabra cifrada: " + palabraCifrada,
      
    );

    console.log(" Resultado guardado en 'salida.txt'");
    rl.close();
  });
});

