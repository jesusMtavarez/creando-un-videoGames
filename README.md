# Creando un videojuego

Juego de laberintos en HTML Canvas y JavaScript, sin dependencias. Busca el diamante y evita las bombas.

## Cómo jugar

Abre `index.html` en el navegador o sirve la carpeta con `python3 -m http.server 8000` y visita `http://localhost:8000`.

- Usa las flechas del teclado o los botones de dirección en pantalla.
- Cada bomba resta una vida y devuelve al jugador al inicio del nivel. Al perder las tres vidas, se detienen el juego y el cronómetro.
- Pulsa **Reiniciar** para volver al primer nivel con tres vidas. También funciona durante una partida y después de terminar.
- El cronómetro indica milisegundos. Solo hay un cronómetro por partida. Al completar el juego, el mejor tiempo se guarda en el navegador y no se borra al reiniciar.

## Verificación

1. Desde el inicio, pulsa **Derecha** tres veces. Debes perder una vida por toque o pulsación. Después de la tercera bomba comprueba que el tiempo se detiene y que las flechas no mueven al jugador.
2. Pulsa **Reiniciar** varias veces. Comprueba que vuelven las tres vidas y que el cronómetro empieza desde cero. Desde la casilla de inicio, pulsa **Arriba** nueve veces para llegar al segundo nivel.
3. Completa la partida, reinicia y recarga la página: el mejor tiempo debe seguir visible en ese navegador. Una partida posterior más lenta no debe reemplazarlo.
4. Prueba los botones con una ventana estrecha o un teléfono y las flechas con un teclado.

La comprobación automatizada en Chromium usó los mapas originales para las colisiones y para pasar al segundo nivel; una variante de un solo mapa se usó únicamente durante la prueba del guardado del récord y no forma parte del juego.
