//STEPS
 /* 1. Inicializar la variable de control
    2. Definir la condición de control i < totalDias
    3. Incrementar la variable de control i++
    4. Ejecutar el bloque de código console.log('es el dia', dias[i], 'de la semana');
    5. Repetir los pasos 2, 3 y 4 hasta que la condición de control sea falsa
    */

    let i = 0 ; // variable de control
    const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']; // array de dias de la semana
    const totalDias = dias.length; // total de dias de la semana
    
    for (let i = 0; i < totalDias; i++) {
        console.log('es el dia', dias[i], 'de la semana numero ' + (i+1));  
    }

