# Campeones — Web 2.0.7

Web estática del Campeonato de España de Campeones: Liga, Copa, participantes, reglamento, histórico y crónicas.

## Publicación

El contenido de este paquete es el contenido completo de la raíz del sitio web de GitHub/Cloudflare Pages. `index.html` es el punto de entrada. Conservar las rutas relativas tal como están. No es necesario cambiar el Worker, KV ni las tareas de crónicas para publicar esta versión.

## Estructura

- `index.html`, `styles.css`: página y estilos.
- `app.js`, `copa.js`, `cronicas.js`, `temporadas.js`: lógica de la web.
- `assets/`: imágenes y trofeos que utiliza la web.
- `cronicas/index.json`: índice público de crónicas.
- `temporadas/index.json`: índice de temporadas.
- `HISTORIAL_Y_NOTAS.txt`: historial de versiones.

## Actualización de Copa

«Actualizar datos» consulta las eliminatorias por orden de ronda y propaga sus clasificados dentro de una sola operación, de modo que puede descubrir nuevas mesas de rondas posteriores sin nuevas pulsaciones. La información se conserva en el almacenamiento local del navegador. Los errores temporales de consulta se reintentan hasta dos veces y los fallos restantes se indican bajo el botón, sin borrar datos guardados. Los resultados finales solo se acreditan mediante `tableinfos-final`; los estados `sportsState` nunca sustituyen el marcador.

## Recursos tipográficos

Esta distribución no consulta Google Fonts ni otros servidores de tipografías. Usa Inter y Bebas Neue si ya están instaladas localmente y las alternativas de sistema Arial/Impact en caso contrario, por lo que la apariencia puede variar ligeramente entre dispositivos.
