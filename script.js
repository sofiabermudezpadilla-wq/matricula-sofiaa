
const form = document.getElementById("formMatricula");
const error = document.getElementById("error");
const limpiarBtn = document.getElementById("limpiar");
const tabla = document.querySelector("#tablaEstudiantes tbody");
let contador = 1;


form.addEventListener("submit", e => {
  e.preventDefault(); 
  error.textContent = "";

  
  const nombre = document.getElementById("nombre").value.trim();
  const cedula = document.getElementById("cedula").value.trim();
  const fecha = document.getElementById("fecha").value;
  const grado = document.getElementById("grado").value;
  const encargado = document.getElementById("encargado").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const seccion = document.querySelector("input[name='seccion']:checked")?.value || "";

  if (!nombre || !cedula || !encargado || !telefono) {
    error.textContent = "❌ Por favor complete todos los campos obligatorios.";
    error.style.color = "red";
    return;
  }

  error.textContent = "✅ Su matrícula fue exitosa.";
  error.style.color = "green";

  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${contador++}</td>
    <td>${nombre}</td>
    <td>${cedula}</td>
    <td>${fecha || "-"}</td>
    <td>${grado || "-"}</td>
    <td>${encargado}</td>
    <td>${telefono}</td>
    <td>${correo || "-"}</td>
    <td>${seccion || "-"}</td>
  `;
  tabla.appendChild(fila); 


  form.reset();

 
  setTimeout(() => {
    error.textContent = "";
  }, 2000);
});


limpiarBtn.addEventListener("click", () => {
  form.reset();       
  error.textContent = ""; 
});


