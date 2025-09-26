AOS.init({
  duration: 1000, // duración de la animación
  once: true      // la animación ocurre una sola vez
});
    function mostrarOcultar() {
      const info = document.getElementById("info");
      if (info.style.display === "none" || info.style.display === "") {
        info.style.display = "block";
        info.classList.add("animada");
      } else {
        info.style.display = "none";
      }
    }