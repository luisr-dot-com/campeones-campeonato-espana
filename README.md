# Campeones — Web 2.1.0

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

## Temporadas: Liga T1 archivada, Liga T2 pendiente, Copa T1 activa

La Temporada 1 de Liga se consulta en Histórico mediante `temporadas/temporada-1.json`.
El archivo fija 155 resultados oficiales de 6 divisiones (46 participantes) exportados el 11/12/2026; no se vuelve a consultar BGA para la clasificación.
Se utiliza puntuación de Liga 3-1-0 y desempate por puntos, enfrentamientos directos, diferencia directa, diferencia general y orden BGA.
Los marcadores 3-0 atribuidos por vencimiento de plazo se conservan con asterisco. La orientación izquierda/derecha sigue el orden de jugadores del export BGA, sin acreditar localía.
La Temporada 2 de Liga no tiene aún IDs de torneos; por seguridad presenta estado «en preparación» y no reutiliza los torneos de T1.
La Copa sigue siendo Temporada 1, con su Worker y funcionalidad actual sin cambios. No se archiva todavía.
Para publicar la T2 operativa deberán configurarse nuevos IDs de torneos y relación de participantes; no basta con cambiar el número visible de temporada.
