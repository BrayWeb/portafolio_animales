
document.addEventListener("DOMContentLoaded", () => {

  // Mensaje de bienvenida
  alert("👋 Bienvenido a mi portafolio");
  console.log("La página se cargó correctamente");

  const botonCambiarTexto = document.getElementById("btn-cambiar-texto");
  const botonToggle = document.getElementById("btn-toggle");
  const parrafo = document.getElementById("texto-dinamico");

  console.log("Elementos capturados del DOM");

  // Cambiar el texto del párrafo
  botonCambiarTexto.addEventListener("click", () => {
    parrafo.textContent = "Estoy aprendiendo desarrollo web y este es mi portafolio 🚀";
    console.log("Texto del párrafo cambiado");
  });

  // Mostrar u ocultar el párrafo
  botonToggle.addEventListener("click", () => {
    if (parrafo.style.display === "none") {
      parrafo.style.display = "block";
      console.log("Contenido mostrado");
    } else {
      parrafo.style.display = "none";
      console.log("Contenido ocultado");
    }
  });

});
