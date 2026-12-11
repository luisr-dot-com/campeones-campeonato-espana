# Campeones Web 2.1.2 - Homogeneización de Histórico T1

Esta entrega parte del ZIP completo 2.1.1 con los seis torneos T2 y mantiene TODOS los recursos web.

- Histórico Liga reutiliza las mismas reglas CSS de tabla, jornadas, tarjetas y tabs que Liga activa (selectores CSS compartidos); no se rediseñan esos componentes por duplicado.
- Corrige usuario BGA pegado al nombre del equipo (usuario en línea inferior).
- Corrige tarjetas históricas sobredimensionadas; utiliza las mismas dimensiones y colores de división que la Liga activa.
- Identifica la temporada archivada en el título de Histórico; la cabecera de la competición continúa marcando Temporada 2.
- No se cambia el JSON histórico de T1 ni los seis torneos T2.
- No se cambia ni se despliega ningún Worker; Copa no se modifica.

Antes de publicar en producción se recomienda abrir el ZIP localmente servido por HTTP y comprobar las seis divisiones, clasificación, jornadas, enlaces BGA y Copa. En GitHub sustituir el conjunto completo de archivos del ZIP.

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

## Actualización 2.1.1 — Liga T2 (PRUEBA)

Se vinculan las seis divisiones T2 con los torneos 636009, 636014, 636019, 636020, 636021 y 636158, en ese orden.
Los participantes y jornadas se importan de sus overview al pulsar «Actualizar datos» (no se reutilizan las alineaciones de T1).
Cada navegador almacena su estado T2 en una clave distinta; los snapshots compartidos se aceptan solo si el Worker indica `leagueSeason: 2`.
El Worker STAGING de este paquete adjunto debe validarse con `?snapshot=1` antes de cambiar producción; de lo contrario, la web puede consultar los torneos a demanda pero no recuperar datos T2 compartidos.
No se han verificado en vivo los seis torneos contra BGA desde este entorno. Histórico T1 y Copa T1 se conservan.
