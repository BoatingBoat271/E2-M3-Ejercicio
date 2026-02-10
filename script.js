// Lista donde se almacenan todas las tareas ingresadas
let listaDeTareas = [];

// Controla si el usuario desea seguir agregando tareas
let continuar = true;

// Bucle interactivo para capturar multiples tareas
while (continuar) {
  const tarea = prompt("Ingresa una nueva tarea:");

  // Valida que no sea cancelado ni vacio antes de agregar
  if (tarea !== null && tarea.trim() !== "") {
    listaDeTareas.push(tarea.trim());
  }

  // Pregunta si se desea continuar agregando
  continuar = confirm("¿Deseas agregar otra tarea?");
}

// Muestra el encabezado de la lista final
console.log("--- Lista de Tareas Pendientes ---");

// Imprime cada tarea con numeracion
for (let i = 0; i < listaDeTareas.length; i += 1) {
  console.log(`${i + 1}. ${listaDeTareas[i]}`);
}
