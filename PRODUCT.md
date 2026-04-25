# Producto: YachAI

## Register

product

## Solución

**YachAI** es un sistema multi-agente de IA que asiste al docente unidocente en el diseño de sesiones de aprendizaje para aulas multigrado de zonas rurales. A partir del **tema**, los **ciclos presentes en el aula** (III, IV, V) y el **contexto territorial**, cuatro agentes colaboran para generar UNA sesión que atiende simultáneamente a estudiantes de 1ro a 6to de primaria, con propósitos, actividades y **criterios de evaluación diferenciados por ciclo**, alineados a los estándares de aprendizaje del CNEB.

### Los 4 agentes

| Agente | Rol |
|--------|-----|
| 🔍 **Investigador** | Consulta el CNEB oficial y extrae competencias, capacidades y desempeños por ciclo. |
| ✅ **Verificador Pedagógico** | Traduce los desempeños en criterios de evaluación observables y diferenciados por ciclo. **Núcleo del sistema.** |
| 👩‍🏫 **Diseñador** | Estructura la sesión con secuencia didáctica diferenciada y estrategias de gestión multigrado. |
| 📋 **Reportero** | Compila la ficha de sesión lista para imprimir y llevar al aula. |

Detalle técnico → [ARCHITECTURE.md](./ARCHITECTURE.md).

### Usuario final

Docente unidocente que atiende estudiantes de 1ro a 6to de primaria en una sola aula en zonas rurales del Perú.

---

## Propuesta de valor

> YachAI le devuelve al docente unidocente lo más escaso que tiene: **tiempo**.

El docente unidocente dedica **5 a 6 horas diarias** después de clase a planificar el día siguiente — **14 sesiones diferenciadas por semana** (1 por grado y por área, MINEDU), para hasta 13 estudiantes en una sola aula. YachAI reduce el diseño de cada sesión a **menos de 1 minuto**, con criterios de evaluación diferenciados según los estándares de aprendizaje del CNEB.

### Diferenciador frente a herramientas genéricas (ChatGPT, plantillas, IA general)

- **Genuinamente diferenciado por ciclo**, no una sesión única vestida de plural.
- **Anclado al CNEB oficial vigente** como fuente curricular (PDF cargado como `document` block en el Agente 1).
- **Contextualizado al territorio rural** (no urbano genérico).
- **Criterios observables en aula**, no abstractos. Regla de oro del Agente 2: si un criterio no se puede observar en menos de 5 minutos en aula, no es válido.

### Validación

**Pedagógica:** Alfonso Accinelli — Director de Impacto y Programas, Asociación UNACEM. 10+ años de experiencia en innovación educativa, tecnología y digitalización.

**Estratégica:** Geraldine García — Co-founder de Aidea Education · MIT Visiting Fellow · Master en Políticas Públicas, Universidad de Chicago.

---

## Impacto

### Para el docente unidocente

- Recupera **~25-30 horas semanales** (5-6h diarias) que dedicaba a planificación diferenciada manual.
- Reduce el desgaste profesional de planificar todas las noches después de clase.
- Mejora la calidad pedagógica de cada sesión sin sumar carga.

### Para los estudiantes de 1ro a 6to en aula multigrado

- Acceden a aprendizajes evaluados según los **estándares reales de su ciclo** (III, IV o V), no a una clase promedio.
- Mayor motivación al ser reconocidos en su nivel real de logro.
- Cierre progresivo de la brecha de aprendizaje rural-urbana.

### Para el sistema educativo peruano

- Avance concreto hacia el cumplimiento real del **enfoque por competencias del CNEB** en el sector más desatendido (escuelas unidocentes rurales).
- Modelo escalable a multigrado, secundaria y otras realidades educativas del país y de Latinoamérica.

---

## Alcance del MVP (hackathon)

YachAI v0 = **UNA sesión de aprendizaje completa, diferenciada por los 3 ciclos**.

### Features P0 (en el MVP)

1. Input form: área + tema + ciclos presentes + contexto territorial + notas estudiantes.
2. Pipeline de los 4 agentes corriendo end-to-end.
3. Criterios de evaluación diferenciados por ciclo (núcleo del valor).
4. Secuencia didáctica diferenciada (inicio / desarrollo / cierre, con diferenciación por ciclo en cada momento).
5. Propósito de aprendizaje por ciclo.
6. Contextualización al territorio rural.
7. Output imprimible / descargable (HTML estilizado o PDF).

### Out of scope para el MVP

- Generación de unidad completa con N sesiones (sexy pero distrae del núcleo).
- Programación curricular anual.
- Banco de sesiones reusables.
- Modo offline.
- App móvil.

Detalle de priorización → [ROADMAP.md](./ROADMAP.md).

---

## Pitch tagline

> _"YachAI: porque cada docente rural merece tiempo para enseñar, no para planificar."_

Pitch completo → [PITCH.md](./PITCH.md).

---

## Brand Personality

**Tres palabras:** _serio · pedagógico · cercano._

- **Serio** sin ser frío. La docente lo enseña a su director y al auditor MINEDU sin dudar; el output queda al lado de un documento institucional sin desentonar.
- **Pedagógico** en el lenguaje y la estructura. Habla con vocabulario técnico correcto del CNEB (competencias, capacidades, desempeños, criterios, niveles de logro, andamiajes) — no con jerga tech ni con simplificaciones que insulten al docente.
- **Cercano** en el tono. Voz adulta peruana, español del Perú, sin trato infantil. Cuando hay margen, calidez. Nunca paternalismo.

**Voz:**
- Hablamos al docente como par profesional, no como usuario "a quien hay que ayudar".
- Reconocemos el esfuerzo (5-6h diarias) sin victimizar.
- Cuando algo es serio, lo decimos serio. Cuando algo es del aula, hablamos del aula.

---

## Anti-references

YachAI **NO debe parecerse** a:

- **EdTech genérica infantil** (Khan Academy, Duolingo, Coursera-style). Mascotas, gamificación, badges, confeti, paletas saturadas tipo crayola, ilustraciones planas con gente sonriente. Adultiza al docente; el usuario es un profesional, no un alumno.
- **Marketing AI hyped** (gradientes pastel, "Future of Education", emoji bombarderos, hero stats template). El producto es serio, no una venta.
- **Dashboard SaaS B2B frío** (Linear/Vercel-clone con literal cero alma). Necesitamos calidez, no Silicon Valley.
- **ChatGPT / chat genérico**. Bubble chat infinito, output sin estructura, sin diferenciación pedagógica. YachAI es estructurado por diseño — la sesión llega con secciones I-IX numeradas, no en una caja de respuesta libre.

**Concretos a evitar en código:**
- Gradient text en cualquier lugar (banned por skill y por marca).
- Side-stripe borders como acento decorativo (banned).
- Glassmorphism / blur-everywhere por defecto.
- Tipografías display infantiles (Comic Sans, scripts redondas, etc.).
- Emoji como vector visual primario en headings serios. Aceptables solo como pin discreto en categorías (ej. los 4 agentes).
- Animaciones decorativas de scroll, parallax, o movimiento que no comunique estado.

---

## Design Principles

Cinco principios estratégicos. Cuando dos se contradicen, **el #1 manda**.

1. **Defendible ante MINEDU primero, lindo después.** Cualquier decisión visual o de copy debe sobrevivir el escrutinio de un auditor pedagógico de UGEL. Si una opción gana en estética pero pierde credibilidad institucional, está mal. La ficha imprimible es el output oficial; el shell es el envoltorio. Ambos respetan esta jerarquía.
2. **El tiempo del docente es sagrado.** Cada clic, scroll, espera, modal, paso adicional es una traición pequeña al usuario que ya da 5-6h diarias a la planificación. Default a inputs pre-cargados, defaults sensatos, cero pasos opcionales que no aporten.
3. **Diferenciación por ciclo es no negociable.** Es el núcleo del producto. Si una decisión técnica, de UX o de scope amenaza con diluir la diferenciación de evaluación entre III, IV y V, la decisión está mal — corregir antes de avanzar.
4. **Rural-first, no urbano-trasladado.** Asumir conexión intermitente, hardware bajo, luz pobre, materiales sin laboratorio. Nunca asumir tablet de gama alta o internet de fibra. El producto pesa poco, imprime bien, no requiere tutorial.
5. **Output offline = output online en calidad.** La ficha imprimible no es una versión "degradada" del output digital. Es la versión oficial. El docente puede no volver a abrir YachAI; lo que se llevó al aula tiene que sostenerse solo.

---

## Accessibility & Inclusion

**Target WCAG:** AA en todo el shell. Aspirar a AAA donde no genere fricción.

**Consideraciones de usuario reales:**
- **Conexión intermitente o lenta** (4G rural, satelital, dial-up zonal). Diseñar para 1G en el peor caso. Loading states honestos, sin "skeletons que prometen lo que no llega".
- **Hardware bajo**: laptops básicas, tablets antiguas, smartphones de gama media. Animaciones costosas (WebGL shaders, motion permanente) deben pausarse cuando el usuario está en task crítico.
- **Luz pobre**: aulas sin luz adecuada, planificación nocturna. Contraste alto siempre; texto mínimo `#9ca3af` sobre `#0a0a0a` o `#000`. Ningún gris < 4.5:1 en texto normal.
- **Touch targets ≥ 44 px**: la docente puede usar tablet en aula. Botones de ciclo, inputs, CTAs.
- **`prefers-reduced-motion`**: respetar siempre. Shader pausa, animaciones quedan estáticas.
- **Lector de pantalla**: `lang="es"`, `aria-pressed` en toggles, `role="alert"` en errores, labels asociados a inputs, alternativas textuales para emoji decorativo.
- **Print-readiness**: la ficha imprimible es legible en blanco/negro a 11pt sin perder estructura ni jerarquía. Tablas con borders sólidas, headings serif, márgenes que ayudan a sostener una página A4 oficial.

**Inclusión cultural:**
- Español del Perú (no neutro latinoamericano).
- Ejemplos siempre rurales y andinos por default (Cajamarca, ciclo del agua, ganadería, papa, herranza). Nunca urbanos por reflejo.
- Vocabulario CNEB exacto (no "evaluación" como genérico — usar "criterios", "desempeños", "estándares" según corresponda).
