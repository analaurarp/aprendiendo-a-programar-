// Algoritmo (bucle for):
// 1. Crear un arreglo con los nombres de los días de la semana.
// 2. Recorrer el arreglo desde la posición 0 hasta la última posición usando un bucle for.
// 3. En cada vuelta del bucle, imprimir el número de día (índice + 1) y el nombre del día correspondiente.
// 4. Terminar cuando se hayan recorrido todos los elementos del arreglo.
// Función que imprime los días usando un bucle for
function imprimirDiasFor() {
  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  for (let i = 0; i < dias.length; i++) {
    console.log(`Día ${i + 1}: ${dias[i]}`);
  }
}

// Algoritmo (bucle while):
// 1. Crear un arreglo con los nombres de los días de la semana.
// 2. Inicializar una variable contador en 0.
// 3. Mientras el contador sea menor que la longitud del arreglo:
//    a) Imprimir el número de día (contador + 1) y el nombre del día correspondiente.
//    b) Incrementar el contador en 1.
// 4. Terminar cuando el contador sea igual a la longitud del arreglo.
// Función que imprime los días usando un bucle mientras (while)
function imprimirDiasWhile() {
  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  let i = 0;
  while (i < dias.length) {
    console.log(`Día ${i + 1}: ${dias[i]}`);
    i++;
  }
}

// Llamadas de ejemplo
imprimirDiasFor();
imprimirDiasWhile();

