const pantallas = document.querySelectorAll(".pantalla");

function mostrarPantalla(id) {
  pantallas.forEach(pantalla => pantalla.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
}

document.getElementById("btn-si-inicio").addEventListener("click", () => {
  mostrarPantalla("pantalla-segura");
});

document.getElementById("btn-no-inicio").addEventListener("click", () => {
  mostrarPantalla("pantalla-fotos");
});

document.getElementById("btn-si-segura").addEventListener("click", () => {
  document.getElementById("btn-contador").classList.remove("oculto");
  document.getElementById("btn-si-segura").disabled = true;
  document.getElementById("btn-si-segura").textContent = "eso espero amor";
  document.getElementById("mensaje-contador").textContent =
    "presiona el botoncito amorc:";
});

let clics = 0;
const botonContador = document.getElementById("btn-contador");

botonContador.addEventListener("click", () => {
  clics++;
  botonContador.textContent = `Presióname 100 veces (${clics}/100)`;

  if (clics >= 100) {
    botonContador.disabled = true;
    mostrarPantalla("pantalla-de-verdad");
  }
});

document.getElementById("btn-bueno").addEventListener("click", () => {
  mostrarPantalla("pantalla-inicio");
});

document.getElementById("btn-no-se").addEventListener("click", () => {
  mostrarPantalla("pantalla-mentirosa");
});

document.getElementById("btn-volver-mentirosa").addEventListener("click", () => {
  mostrarPantalla("pantalla-inicio");
});

document.getElementById("btn-video").addEventListener("click", () => {
  mostrarPantalla("pantalla-video");
  const video = document.getElementById("video-final");
  video.play().catch(() => {
    // Si el navegador bloquea la reproducción automática, puede iniciarse con el control.
  });
});
