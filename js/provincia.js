const detalleProvincia = document.querySelector("#detalle-provincia");

const provinciaJSON = localStorage.getItem("provinciaSeleccionada");
console.log(provinciaJSON)
const provinciaSeleccionada = JSON.parse(provinciaJSON);
console.log(provinciaSeleccionada)

if(!provinciaSeleccionada){
  detalleProvincia.innerHTML = `
    <h2>Selecciona una provincia</h2>
  `;
} else {
  detalleProvincia.innerHTML = `
    <h2>${provinciaSeleccionada.nombre}</h2>
    <p>Latitud: ${provinciaSeleccionada.centroide.lat}</p>
    <p>Longitud: ${provinciaSeleccionada.centroide.lon}</p>
    <p>ID: ${provinciaSeleccionada.id}</p>
  `;
}