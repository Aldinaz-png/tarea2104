/*
Ejercicios de Arrays

1) Tratemos 5 operaciones de array.

● Crear un array con los items “Jazz” y “Blues”.

● Agregar “Rock-n-Roll” al final.

● Reemplazar el valor en el medio por “Classics”. Tu código para
encontrar el valor medio debe funcionar con cualquier array de longitud impar.

● Quitar el primer valor del array y mostrarlo.

● Anteponer Rap y Reggae al array.
*/
let Generos = ["Jazz","Blues"]
console.log(Generos);
Generos.push("Rock-n-Roll");
console.log(Generos);
Generos[1] = "Classics";
console.log(Generos);
Generos.shift();
console.log(Generos);
Generos.unshift("Rap","Reggae");
console.log(Generos);
/*
2) En este script deberás crear un array para guardar los nombres de los días de la semana, empezando por 0 para el domingo. Para comprobar el funcionamiento pide al usuario un número entre 0 y 6 y devuelve el nombre del día. Se supone que el dato tecleado estará entre 0 y 6
*/
let Dias = ["Domingo","Lunes","Martes","Miercoles","Jueves","Viernes","Sabado"];
let numero = prompt("Ingrese un numero entre 1 y 7");
console.log(Dias[numero - 1]);
/*
3) El ejercicio quiere que resolvamos los siguientes puntos.

a) Pide seis nombres por pantalla y los meta en un array

b) Muestra el array entero (todos sus elementos) en el cuerpo de la
página y en la consola

c) Ordena y muestra el array

d) Muestra cuántos elementos tiene el array

e) Busca un nombre introducido por el usuario, dica si lo encuentra y su índice
*/
let Nombres = [];
for (let i=0;i<6;i++){
    let nombre = prompt("Ingrese un nombre");
    Nombres.push(nombre);
}
console.log(Nombres);
document.write(Nombres);
document.write("<br>");
Nombres.sort(); 
console.log(Nombres);
document.write(Nombres);
console.log(Nombres.length);
let nombreBuscado = prompt("Ingrese un nombre a buscar");
let indice = Nombres.indexOf(nombreBuscado);
if (indice !== -1) {    
    console.log("Nombre encontrado en el índice: " + indice);
    document.write("<br>Nombre encontrado en el índice: " + indice);
} else {
    console.log("Nombre no encontrado");
    document.write("<br>Nombre no encontrado");
}