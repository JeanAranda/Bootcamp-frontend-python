// Ejercicio 1: Contar vocales
function contarVocales(texto) {
  const vocales = 'aeiouAEIOU';
  return texto.split('').filter(char => vocales.includes(char)).length;
}

// Ejercicio 2: Eliminar duplicados
function eliminarDuplicados(arr = []) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}

// Ejercicio 3: Invertir texto
function invertirTexto(texto = '') {
  return texto.split('').reverse().join('');
}

// Ejercicio 4: Sumar array
function sumarArray(arr = []) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Ejercicio 5: Celsius a fahrenheit
function celsiusAFahrenheit(c = 0) {
  return (c * 9/5) + 32;
}

// Ejercicio 6: Es palindromo
function esPalindromo(texto = '') {
  const limpiar = texto.toLowerCase().replace(/[^a-z0-9]/g, '');
  return limpiar === limpiar.split('').reverse().join('');
}

// Ejercicio 7: Elementos en Común
function elementosEnComun(arr1 = [], arr2 = []) {
  const set1 = new Set(arr1);
  return arr2.filter(item => set1.has(item));
}

// Ejercicio 8: Mayor número
function mayorNumero(arr = []) {
  return arr.length ? Math.max(...arr) : -1;
}

// Ejercicio 9: Repetir texto
function repetirTexto(texto = '', veces = 1) {
  if (veces <= 0) return '';
  return Array(veces).fill(texto).join(' ');
}

// Ejercicio 10: Capitalizar
function capitalizar(texto = '') {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Ejercicio 11: Filtrar pares
function filtrarPares(arr = []) {
  return arr.filter(num => num % 2 === 0);
}

// Ejercicio 12: Contar palabras
function contarPalabras(frase = '') {
  return frase.trim().split(/\s+/).filter(palabra => palabra.length > 0).length;
}

// Ejercicio 13: Reemplazar palabra
function reemplazarPalabra(frase = '', buscar = '', reemplazar = '') {
  return frase.replace(new RegExp('\\b' + buscar + '\\b', 'g'), reemplazar);
}

// Ejercicio 14: Limpiar array
function limpiarArray(arr = []) {
  return arr.filter(item => item);
}

// Ejercicio 15: Generar rango
function generarRango(n = 0) {
  return n <= 0 ? [] : Array.from({length: n}, (_, i) => i + 1);
}

// Ejercicio 16: Caracter frecuente
function caracterFrecuente(texto = '') {
  const sinEspacios = texto.replace(/\s/g, '');
  if (!sinEspacios) return '';
  
  const frecuencias = {};
  for (let char of sinEspacios) {
    frecuencias[char] = (frecuencias[char] || 0) + 1;
  }
  
  return Object.entries(frecuencias).reduce((a, b) => 
    a[1] > b[1] ? a : b
  )[0];
}

// Ejercicio 17: Contar ocurrencias
function contarOcurrencias(frase = '') {
  const palabras = frase.toLowerCase().trim().split(/\s+/).filter(p => p);
  const conteo = {};
  
  palabras.forEach(palabra => {
    conteo[palabra] = (conteo[palabra] || 0) + 1;
  });
  
  return conteo;
}

// Ejercicio 18: Obtener longitudes
function obtenerLongitudes(texto = '') {
  return texto.trim().split(/\s+/).map(palabra => palabra.length);
}

// Ejercicio 19: Promedio array
function promedioArray(arr = []) {
  if (arr.length === 0) return 0;
  return arr.reduce((sum, num) => sum + num, 0) / arr.length;
}

// Ejercicio 20: Texto a lista
function textoALista(texto = '') {
  return texto.split(',').map(item => item.trim()).filter(item => item);
}

// Tests 
console.log('Ejercicio 1: Contar vocales');
console.log(contarVocales('Hola Mundo')); // 4
console.log(contarVocales('AEIOU')); // 5

console.log('Ejercicio 2: Eliminar duplicados');
console.log(eliminarDuplicados([1,2,2,3])); // [1,2,3]

console.log('Ejercicio 3: Invertir texto');
console.log(invertirTexto('hola')); // 'aloh'

console.log('Ejercicio 4: Sumar array');
console.log(sumarArray([1,2,3])); // 6

console.log('Ejercicio 5: Celsius a fahrenheit');
console.log(celsiusAFahrenheit(100)); // 212

console.log('Ejercicio 6: Es palindromo');
console.log(esPalindromo('A man a plan a canal Panama')); // true

console.log('Ejercicio 7: Elementos en Común');
console.log(elementosEnComun(['a','b'], ['b','c'])); // ['b']

console.log('Ejercicio 8: Mayor número');
console.log(mayorNumero([1, 5, 3])); // 5

console.log('Ejercicio 9: Repetir texto');
console.log(repetirTexto('Hola', 3)); // 'Hola Hola Hola'

console.log('Ejercicio 10: Capitalizar');
console.log(capitalizar('javaScript')); // 'JavaScript'

console.log('Ejercicio 11: Filtrar pares');
console.log(filtrarPares([1,2,3,4])); // [2,4]

console.log('Ejercicio 12: Contar palabras');
console.log(contarPalabras(' Uno dos tres ')); // 3

console.log('Ejercicio 13: Reemplazar palabra');
console.log(reemplazarPalabra('Hola mundo', 'mundo', 'JS')); // 'Hola JS'

console.log('Ejercicio 14: Limpiar array');
console.log(limpiarArray([null, undefined, NaN, 4])); // [4]

console.log('Ejercicio 15: Generar rango');
console.log(generarRango(3)); // [1,2,3]

console.log('Ejercicio 16: Caracter frecuente');
console.log(caracterFrecuente('aabbbc')); // 'b'

console.log('Ejercicio 17: Contar ocurrencias');
console.log(contarOcurrencias('a b a b c')); // { a: 2, b: 2, c: 1 }

console.log('Ejercicio 18: Obtener longitudes');
console.log(obtenerLongitudes('Hola mundo JS')); // [4,5,2]

console.log('Ejercicio 19: Promedio array');
console.log(promedioArray([2, 4, 6, 8])); // 5

console.log('Ejercicio 20: Texto a lista');
console.log(textoALista(' manzana, pera , uva')); // ['manzana', 'pera', 'uva']
