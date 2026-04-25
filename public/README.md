# public/

Carpeta de assets servidos estáticamente por Next.js.

## `cneb-primaria.pdf` (pendiente)

El **Agente 1 — Investigador Curricular** carga este archivo automáticamente como `document` block (PDF base64) al hacer la llamada a Claude. Esto le da al sistema fidelidad curricular oficial.

**Para activarlo:**

1. Descarga el PDF oficial del CNEB de Educación Primaria desde minedu.gob.pe.
2. Guárdalo en este folder con el nombre exacto: `cneb-primaria.pdf`.
3. Reinicia el dev server.

**Si no existe:** YachAI sigue funcionando — el Agente 1 trabaja con su conocimiento del CNEB oficial vigente del MINEDU sin el PDF adjunto.

## `demo-fallback.json` (futuro)

Output pre-generado de un caso real de Gaby para usar como **Plan B** si la API de Claude falla durante el demo en vivo. Hoy esa función la cumple `lib/mockData.ts` (modo MOCK), pero podríamos exponerlo como JSON descargable post-MVP.
