# Aidea Deck — Slide "Solución habilitada por IA"

> **Cómo usar este archivo:** abre el template del deck, ve celda por celda, copia el bloque entre las líneas `--- CELDA: ... ---` y pega en la casilla correspondiente. Cada bloque está auto-contenido (sin headers Markdown, sin viñetas Markdown que no queramos en el deck) — copy-paste directo.
>
> Cifras validadas con Gaby: aula unidocente máx **13 estudiantes** · **14 sesiones diferenciadas/semana** (1 por grado y por área, MINEDU) · **5-6 horas diarias** de planificación · 4 agentes IA encadenados.

---

--- CELDA: Nombre del equipo o de la solución ---

YachAI

--- FIN ---


--- CELDA: Integrantes (rol · nombre y apellido) ---

Gaby Perales — Docente nivel primaria · Validadora pedagógica
Fabricio Ricapa — Desarrollador · Backend / orquestación de agentes
Sebastian Bimbi — Desarrollador · Estrategia & pitch
Lucero Vásquez — UX/UI Designer

--- FIN ---


--- CELDA: Link público del MVP ---

[Pegar URL de Vercel cuando se despliegue · si no hay deploy: "Demo en vivo durante presentación"]

--- FIN ---


--- CELDA: Link del código GitHub ---

[Pegar URL del repo cuando se inicialice · ver nota al final]

--- FIN ---


--- CELDA: Problema ---

¿Cómo podríamos ayudar al docente unidocente multigrado en zonas rurales del Perú a planificar una sola sesión integrada que atienda simultáneamente a estudiantes de 1ro a 6to —hasta 13 alumnos en una misma aula— organizada por los 3 ciclos del CNEB (III, IV y V) y evaluada según los estándares de aprendizaje correspondientes a cada ciclo?

--- FIN ---


--- CELDA: Solución ---

YachAI es un sistema multi-agente de IA que genera automáticamente una sesión de aprendizaje integrada, diferenciada por ciclo (III, IV y V) y alineada al CNEB oficial del MINEDU, lista para llevar al aula en menos de 1 minuto.

Cuatro agentes especializados colaboran: Investigador Curricular (consulta el CNEB), Verificador Pedagógico (genera criterios de evaluación observables y diferenciados — el corazón del sistema), Diseñador (estructura la sesión contextualizada al territorio rural) y Reportero (entrega la ficha lista para imprimir).

--- FIN ---


--- CELDA: Herramientas de IA — Front end ---

Next.js 14 + TypeScript + Tailwind CSS. UI con 4 cards animadas que muestran el pipeline en vivo (estados idle / working / done), render Markdown de la ficha generada, e impresión nativa para llevarla al aula.

--- FIN ---


--- CELDA: Herramientas de IA — Back end ---

API Routes de Next.js sobre runtime Node.js. Sistema multi-agente con 4 agentes encadenados secuencialmente: Investigador Curricular → Verificador Pedagógico → Diseñador → Reportero. Orquestación con streaming Server-Sent Events para actualizar el frontend en tiempo real. Modelo IA: Anthropic Claude Sonnet 4.5 (claude-sonnet-4-5-20250929) vía @anthropic-ai/sdk. Cada agente con prompt maestro especializado.

--- FIN ---


--- CELDA: Herramientas de IA — Bases de datos / APIs ---

CNEB Primaria oficial del MINEDU cargado como document block (PDF base64, entrada multimodal) en el Agente 1 — fidelidad curricular nativa, no scraping ni búsqueda en internet. Datos de validación cuantitativa: ENDO 2018 y ENDO REMOTA 2021 (encuestas oficiales del MINEDU). Deploy: Vercel.

--- FIN ---


--- CELDA: Impacto educativo ---

Estudiantes acceden a aprendizajes evaluados según los estándares reales de su ciclo (III, IV o V), no a una clase promedio que ignora sus diferencias.

El docente unidocente puede dedicar el tiempo recuperado al acompañamiento directo en aula, no a planificar fuera del horario laboral.

Sesiones contextualizadas a la realidad rural peruana (territorio, materiales locales, lenguaje), no contenido genérico tipo ChatGPT.

Avance concreto hacia el cumplimiento real del enfoque por competencias del CNEB en el sector más desatendido: las escuelas unidocentes rurales.

Modelo replicable para reducir la brecha de aprendizaje rural-urbana — escalable a multigrado, secundaria y otras realidades educativas del país y de Latinoamérica.

--- FIN ---


--- CELDA: Indicador de impacto (solo 1) — VERSIÓN A · imagen visceral [recomendada] ---

YachAI reduce el diseño de cada sesión de 5 a 6 horas diarias a menos de 1 minuto. El docente unidocente recupera el tiempo equivalente a una semana laboral completa que hoy dedica fuera del aula a planificar 14 sesiones diferenciadas (1 por grado y por área, exigencia MINEDU).

--- FIN ---


--- CELDA: Indicador de impacto (solo 1) — VERSIÓN B · número agregado [alternativa] ---

YachAI le devuelve al docente unidocente ~25 a 30 horas semanales actualmente perdidas en planificación manual de 14 sesiones diferenciadas (5-6 horas cada noche). Equivale a una semana laboral completa recuperada para acompañamiento en aula.

--- FIN ---


--- CELDA: Usuario de la solución — versión LARGA ---

Docente unidocente que atiende hasta 13 estudiantes de 1ro a 6to de primaria en una sola aula (los 3 ciclos del CNEB simultáneamente) en zonas rurales del Perú. Validado con Gaby Perales, docente unidocente miembro del equipo, y respaldado por Alfonso Accinelli (UNACEM · validación pedagógica) y Geraldine García (co-founder Aidea, MIT Visiting Fellow, MPP U. Chicago · validación estratégica).

--- FIN ---


--- CELDA: Usuario de la solución — versión CORTA [si no entra la larga] ---

Docente unidocente que atiende estudiantes de 1ro a 6to de primaria en una sola aula en zonas rurales del Perú. Validado con Gaby Perales, docente del equipo.

--- FIN ---


--- CELDA: Logo de la solución (high end · generado por IA) ---

Brief para generador de imagen (Midjourney / DALL·E / Imagen 3):

Minimalist tech-forward logomark for "YachAI" — an AI tool for rural Peruvian teachers. A stylized capital letter "Y" formed by three converging lines representing the three primary cycles (III, IV, V) merging into a single learning path. Color: emerald-green accent #27F3A9 on deep black background with subtle gradient. Modern, geometric, premium edtech aesthetic. No text, no Andean clichés, no children illustrations. Clean vector style. Square 1:1 composition.

Paleta obligatoria: negro #000 + verde #27F3A9 + outline #30463C (consistente con el MVP).

--- FIN ---


---

## Notas tácticas (NO copiar al deck)

### Indicador: cuál usar

- **VERSIÓN A** (recomendada) — visceral, conecta con la imagen del pitch que Gaby usa: "5-6 horas cada noche".
- **VERSIÓN B** — número agregado más impresionante (~25-30h/sem ≈ semana laboral). Útil si el jurado es más cuantitativo.

Mi voto: **VERSIÓN A**. Gana en demo en vivo. Si quieren mostrar la magnitud del problema, la VERSIÓN B sirve para el slide de impacto, no para el indicador único.

### Link MVP

Tres opciones, en orden de credibilidad:

1. **Desplegar a Vercel ahora** → URL real. Comando: `vercel --prod` desde la raíz (requiere `npm i -g vercel` y login). Toma ~3 minutos.
2. **Demo en vivo durante presentación** → texto literal en la celda. Honesto y suficiente.
3. **localhost:3000** → último recurso. Resta puntos.

### Link GitHub

El repo aún no es git. Para tener un link público antes del pitch:

```bash
cd /Users/sebasbimbi/No-Cloud/Projects/yachai
git init
git add -A
git commit -m "YachAI MVP — sistema multi-agente para docentes unidocentes rurales"
gh repo create yachai --public --source=. --remote=origin --push
```

Eso deja un repo público en `https://github.com/<tu-usuario>/yachai`. Decisión: ¿lo hacemos ahora o queda como pendiente?

### Si la celda "Usuario" no entra completa

Usen la versión CORTA. La mención de Gaby + Alfonso + Geraldine queda mejor en la celda de "Solución" o "Impacto educativo" como bloque al final.

### Logo

Si no alcanzan a generar el logo high-end:

- Placeholder rápido: la "Y" del header del MVP ya respeta el design system. Captura de pantalla del header → recortar el cuadro de "Y" → colocar en la celda.
- Para versión final post-hackathon: generar con DALL·E 3 / Midjourney usando el brief de arriba.
