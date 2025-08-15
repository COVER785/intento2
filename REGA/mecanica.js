const cartas = document.querySelectorAll('.carta');
const musica = document.getElementById('musica');
const musicaFinal = document.getElementById('musica-final');
const imagenFinal = document.getElementById('imagen-final');

cartas.forEach(carta => {
  carta.addEventListener('dblclick', () => {
    const abierto = carta.getAttribute('data-abierto');

    if (abierto === 'false') {
      // Cambiar imagen de sobre
      const nuevoContenido = carta.getAttribute('data-contenido');
      carta.src = nuevoContenido;
      carta.setAttribute('data-abierto', 'true');

      // Reproducir música inicial
      musica.currentTime = 0;
      musica.play();

      // Lluvia de confeti
      confetti({
        particleCount: 250,
        spread: 150,
        origin: { y: 0.6 }
      });

      // Verificar si todas las cartas están abiertas
      const todasAbiertas = [...cartas].every(c => c.getAttribute('data-abierto') === 'true');

      if (todasAbiertas) {
        // Mostrar imagen final
        imagenFinal.style.display = 'block';

        // Detener música inicial
        musica.pause();
        musica.currentTime = 0;

        // Reproducir música final
        musicaFinal.currentTime = 0;
        musicaFinal.play();
      }
    }
  });
});

// Ocultar imagen final al hacer clic
imagenFinal.addEventListener('click', () => {
  imagenFinal.style.display = 'none';
});
