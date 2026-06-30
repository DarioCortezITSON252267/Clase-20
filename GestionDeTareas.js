// =====================================
// Sistema de Gestión de Tareas
// =====================================

/*
INSTRUCCIONES GENERALES:

1. Lee cuidadosamente cada sección.
2. Completa únicamente donde se indica con TODO.
3. No borres la estructura base.
4. Agrega comentarios explicando tu lógica.
5. Prueba cada función antes de continuar.
6. NO USAR INTELIGENCIA ARTIFICIAL.
*/


// =====================================
// 1. Arreglo inicial de tareas
// =====================================
/* Cada tarea tiene: nombre: string, prioridad: number (1 = alta, 2 = media, 3 = baja), completada: boolean*/

const tareas = [
  { nombre: "Ir a la playa", prioridad: 1, completada: false },
  { nombre: "Estudiar JS", prioridad: 2, completada: true },
  { nombre: "Ver películas", prioridad: 3, completada: false }
];

// =====================================
// 2. Funciones
// =====================================

/* TODO 1:Crear una función que recorra el arreglo de tareas y muestre en consola: nombre de la tarea, estado: "Completada" o "Pendiente" */

function mostrarTareas(lista) {
  lista.forEach(tarea => {
    const estado = tarea.completada ? "Completada" : "Pendiente";
    console.log(`- ${tarea.nombre} [${estado}]`);
  });
}
// Explicacion: Se utiliza un forEach para pasar por cada tarea del arreglo dentro de este se revisa el estado si es completada o pendiente y una vez que la tengamos sacamos el nombre.


/* TODO 2: Crear una función flecha que retorne solo las tareas completadas. Usar filter.*/

const obtenerCompletadas = (lista) => {
  return lista.filter(tarea => tarea.completada === true);
};
//Explicacion: Se crea un arreglo donde se guarden las tareas y con el estado completada 

/* TODO 3: Función flecha que retorne solo pendientes con filter */

const obtenerPendientes = (lista) => {
  return lista.filter(tarea => tarea.completada === false);
};
//Explicacion: Un arreglo similar al anterior pero con l diferencia de utilizar false para que entregue las tareas pendientes

/* TODO 4: Crear una función flecha que retorne solo los nombres de las tareas. Usar map. */

const obtenerNombres = (lista) => {
  return lista.map(tarea => tarea.nombre);
};
//Explicacion:map transforma el arreglo agarra el objeto completo de la tarea y devuelve el texto del nombre.

/* TODO 5: Crear una función que retorne el total de tareas. */

function contarTareas(lista) {
  return lista.length;
}
//Explicacion: Solamente se utuliza el legth que viene con los arreglos en la mayoria de lenguajes 

// =====================================
// 3. Objeto sistema
// =====================================

/* TODO 6: Completar los métodos usando this.tareas - mostrarTareas: debe llamar a la función mostrarTareas - mostrarCompletadas: debe usar obtenerCompletadas - mostrarPendientes: debe usar obtenerPendientes*/

const sistema = {
  tareas: tareas,
  mostrarTareas: function() {
    mostrarTareas(this.tareas);
  },
  mostrarCompletadas: function() {
    const completadas = obtenerCompletadas(this.tareas);
    mostrarTareas(completadas);
  },
  mostrarPendientes: function() {
    const pendientes = obtenerPendientes(this.tareas);
    mostrarTareas(pendientes);
  }
};
//Explicacion: se utiliza this para el arreglo de tareas , despues se filtra las tareas completadaspara despues pasar a guardarlas en una variable, y se imprimen

// =====================================
// 4. Condicionales
// =====================================

/* TODO 7: Si el arreglo tareas está vacío: mostrar "No hay tareas"
Si todas las tareas están completadas: mostrar "Todas las tareas completadas"*/

if (tareas.length === 0) {
  console.log("No hay tareas");
} else {
  const tareasPendientes = obtenerPendientes(tareas);
  if (tareasPendientes.length === 0) {
    console.log("Todas las tareas completadas");
  }
}
//Explicacion: Se utiliza un if para ver el contenido de areglo de tareas si no hay contenido se muestra el mensaje y si si hay pasa a realizar el mismo procedimiento pero en tareasPendientes

// =====================================
// 5. Switch
// =====================================

/* TODO 8: Usar la variable opcion para ejecutar:  1 -> mostrar todas las tareas. 2 -> mostrar tareas completadas. 3 -> mostrar tareas pendientes. default -> mostrar "Opción inválida"
*/

const opcion = 1;
switch (opcion) {
  case 1:
    console.log("--- TODAS LAS TAREAS ---");
    sistema.mostrarTareas();
    break;
  case 2:
    console.log("--- TAREAS COMPLETADAS ---");
    sistema.mostrarCompletadas();
    break;
  case 3:
    console.log("--- TAREAS PENDIENTES ---");
    sistema.mostrarPendientes();
    break;
  default:
    console.log("Opción inválida");
}

// =====================================
// 6. Pruebas
// =====================================

/* TODO 9: Llamar funciones para comprobar que todo funciona correctamente. Usar console.log donde sea necesario. */ 

console.log("Pruebas");
console.log(`Tareas:. ${contarTareas(tareas)}`);
console.log("Nombre de tareas: ", obtenerNombres(tareas));