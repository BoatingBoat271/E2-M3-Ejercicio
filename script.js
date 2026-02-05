const listaDeTareas = [];

let continuar = true;

while (continuar) {
  const tarea = prompt("Ingresa una nueva tarea:");

  if (tarea !== null && tarea.trim() !== "") {
    listaDeTareas.push(tarea.trim());
  }

  continuar = confirm("¿Deseas agregar otra tarea?");
}

console.log("--- Lista de Tareas Pendientes ---");

for (let i = 0; i < listaDeTareas.length; i += 1) {
  console.log(`${i + 1}. ${listaDeTareas[i]}`);
}
