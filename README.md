# Quiz AWS · ESPOL

Minijuego de preguntas para el evento del **AWS Student Builder Group de ESPOL**. Enseña a elegir el servicio de AWS adecuado para un escenario real (S3, Lambda, EC2, DynamoDB, CloudWatch, RDS e IAM).

Está pensado para celulares (mobile-first), funciona en el navegador y no necesita instalación ni servidor.

## Cómo se juega

1. Se muestran 8 preguntas, una a la vez, cada una con un escenario práctico y 4 opciones.
2. **Respuesta correcta:** suma 1 punto y muestra una breve explicación.
3. **Respuesta incorrecta:** aparece un meme a pantalla completa con el mensaje *"¡Reto desbloqueado! Haz 5 sentadillas para continuar"*. Al presionar **"Ya hice las 5"** se revela la respuesta correcta con su explicación y el juego sigue.
4. Al final se muestra el puntaje (por ejemplo, `5/8`) y el botón **"Volver a jugar"**.

## Cómo ejecutarlo

**Opción 1:** abre `index.html` con doble clic.

**Opción 2 (para probar en el celular):** levanta un servidor local desde la carpeta del proyecto y abre la dirección desde un teléfono conectado a la misma red Wi-Fi.

```bash
python -m http.server 8080
```

Luego entra a `http://localhost:8080`, o a `http://<IP-de-tu-computadora>:8080` desde el celular.

## Estructura del proyecto

```
├── index.html          Pantallas del juego
├── styles.css          Diseño (mobile-first)
├── game.js             Lógica del juego
├── data/
│   ├── questions.js    Preguntas (fácil de editar)
│   └── memes.js        Lista de memes
└── assets/memes/       Memes de ejemplo (SVG)
```

## Cómo editar el contenido

**Preguntas:** modifica `data/questions.js`. Cada pregunta tiene este formato:

```js
{
  scenario: "Texto del escenario...",
  options: ["Opción A", "Opción B", "Opción C", "Opción D"], // exactamente 4
  correctIndex: 0,                                           // 0 a 3
  explanation: "Una frase que explica la respuesta correcta."
}
```

El orden de las opciones es fijo, no se mezcla. El juego usa todas las preguntas de la lista, así que el número que aparece en pantalla ("Pregunta N de 8") se ajusta solo.

**Memes:** los de `assets/memes/` son placeholders originales. Para reemplazarlos, sustituye los archivos manteniendo el nombre, o edita `data/memes.js` con las rutas de tus propias imágenes (png, jpg, gif o svg). Verifica que tengas derechos de uso sobre las imágenes que agregues.

## Tecnologías

HTML, CSS y JavaScript puros, sin dependencias ni paso de compilación.

## Ideas para después de la beta

- Mezclar el orden de las opciones.
- Temporizador en el reto del meme.
- Sonidos.
- Tabla de posiciones.
- Memes reales del grupo.
- Más preguntas.
