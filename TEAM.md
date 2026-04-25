# Team

## Equipo (4 personas)

| Persona | Rol | Función en YachAI |
|---------|-----|-------------------|
| **Gaby Perales** | Docente nivel primaria | Validador continuo del producto. Aporta el caso real para el demo. Valida CNEB y lenguaje pedagógico. **Presenta los primeros 45 segundos del pitch** (voz del usuario). |
| **Fabricio Ricapa** | Desarrollador | Backend / orquestación de los 4 agentes. Implementa los prompts maestros + wrapper Claude API. |
| **Sebastian Bimbi** | Desarrollador / Estratega | Pitch deck, narrativa, datos duros, copy del producto. **Maneja el demo en vivo y cierra el pitch.** |
| **Lucero Vásquez** | UX/UI Designer | UI con las 4 cards animadas (idle/working/done) + render de la ficha de sesión final con calidad de doc MINEDU. |

---

## Distribución por etapa del hackathon

### Pre-hackathon

| Persona | Tarea |
|---------|-------|
| Gaby | Prepara 1 caso real (área + tema + ciclos + contexto + perfiles de estudiantes). Lleva el CNEB Primaria impreso por si `web_search` falla. |
| Fabricio | Setup repo, deploy Vercel, "hello world" de Claude API. |
| Lucero | Mockup en Figma del flow de las 4 cards + ficha de sesión final. |
| Bimbi | Pitch deck (5 slides), datos duros de unidocentes en Perú, nombre final, copy del producto. |

### Día D (8 horas en EdHack)

Ver timeline detallado en `chat-context.md` líneas 2547-2606. Resumen:

| Hora | Foco | Hito |
|------|------|------|
| H0–H1 | Setup + Agente 1 funcionando con PDF CNEB | Agente 1 devuelve matriz curricular válida |
| H1–H2 | Agente 2 (núcleo: criterios diferenciados) | Devuelve criterios observables por ciclo |
| H2–H3 | Agente 3 (modo SESIÓN) + Agente 4 | Pipeline end-to-end con caso real |
| **H3 ⛳** | **Checkpoint 1**: ¿genera ficha completa sin errores? | Si SÍ → UI; si NO → debug |
| H3–H5 | Frontend: form + 4 cards animadas + render de ficha | UI navegable |
| H5–H6 | Pulido visual de ficha (calidad MINEDU) | Ficha imprimible y profesional |
| **H6 ⛳** | **Checkpoint 2**: ¿demo end-to-end funciona en vivo? | Si SÍ → ensayo; si NO → fallback con demo data |
| H6–H7 | Demo data backup + 3 casos pre-cargados | Botón secreto de respaldo |
| H7–H8 | Pitch + ensayo (mínimo 3 corridas completas) | Pitch grabado mentalmente |

---

## Mentores / Advisors

### Alfonso Accinelli — Validación pedagógica

- **Cargo:** Director of Impact and Programs, Asociación UNACEM
- **Experiencia:** 10+ años en innovación educativa, tecnología y digitalización.
- **Aporte clave a YachAI:**
  1. Validación de que el dolor es real y top-3 en zonas rurales.
  2. Pivote crítico: _"el docente tiene que estar contento; resuelve UNA cosa bien antes de escalar"_ → llevó al equipo de Opción B (recursiva) a Opción A (sesión perfecta).
  3. Identificó **criterios de evaluación diferenciados** como el núcleo de valor (no la generación de contenido).
  4. Aportó marco de priorización P0/P1/P2.

**Cita autorizada para el pitch:**

> _"Hablamos con Alfonso Accinelli, director de impacto en UNACEM, quien validó: el problema real del docente no es generar contenido. Es la diferenciación de evaluación. Eso es lo que le quita 5 a 6 horas todos los días."_

### Geraldine García — Validación estratégica

- **Cargo:** Co-founder de Aidea Education · MIT Visiting Fellow.
- **Formación:** Master en Políticas Públicas, Universidad de Chicago.
- **Aporte clave a YachAI:** mentoría pit-stop durante el día del hackathon (ver `MENTORSHIP-PITSTOP.md`).
  1. **Apertura del pitch:** los mejores pitches de Aidea **personalizan el dolor**. Hablar en primera persona, hacer preguntas que el jurado se imagine viviendo.
  2. **Demo:** lo interesante no es la arquitectura — es el **journey del usuario**. Específico, consistente con el pitch, con tecnicismos pedagógicos correctos.
  3. **Defensibilidad vs ChatGPT:** apalancarse de IA y **mostrar el valor del multi-agente**. La multimodalidad (PDF CNEB como entrada) refuerza la frontera.
  4. **Autorizó cita** como advisor en el pitch.

**Cita autorizada para el pitch:**

> _"Y Geraldine García, co-founder de Aidea, validó la jugada estratégica."_

### Pregunta abierta a Alfonso (post-hackathon)

> _"Alfonso, ¿podrías mencionar nuestro proyecto a algún docente rural de tu red para validación post-hackathon? Queremos llevar esto a producción real, no quedarnos en el prototipo."_

UNACEM trabaja en zonas mineras rurales con escuelas → semilla para piloto real post-hackathon.

---

## Reglas de colaboración durante el hackathon

- **Ningún rol presenta el pitch solo.** Gaby abre, Bimbi cierra. Fabricio + Lucero son backup técnico.
- **Gaby es la única validadora pedagógica.** Si dice "esto no se siente real", se ajusta — sin discusión.
- **Bimbi tiene voto de scope.** Si alguien quiere agregar una feature después de H5, Bimbi dice no y muestra `ROADMAP.md`.
- **Mínimo 3 corridas de pitch completas** entre H7 y H8. Sin excepciones.
