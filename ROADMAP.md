# Roadmap

## Decisión de scope (post-mentoría con Alfonso Accinelli)

> _"El docente tiene que estar contento con el tool. Lo primero que debemos resolver es lo que tenga más impacto. Si tenemos la ficha técnica y no la sesión, no sería una solución funcional."_ — Alfonso Accinelli, UNACEM.

**MVP = UNA sesión perfecta diferenciada por ciclo. Nada más.**

Alfonso fue claro: simplificar el scope, perfeccionar el núcleo. Por eso descartamos la generación recursiva (Unidad → N Sesiones), aunque sigue como visión a largo plazo en el pitch.

---

## Priorización

| # | Feature | Prioridad | En MVP |
|---|---------|-----------|--------|
| 1 | Criterios de evaluación diferenciados por ciclo | 🔴 P0 | ✅ |
| 2 | Secuencia didáctica diferenciada (inicio/desarrollo/cierre) | 🔴 P0 | ✅ |
| 3 | Contextualización al territorio rural | 🔴 P0 | ✅ |
| 4 | Propósito de aprendizaje por ciclo | 🔴 P0 | ✅ |
| 5 | Output descargable / imprimible | 🔴 P0 | ✅ |
| 6 | Rúbrica diferenciada con 4 niveles de logro | 🟡 P1 | ⚠️ Si da tiempo |
| 7 | Guía de gestión multigrado | 🟡 P1 | ⚠️ Si da tiempo |
| 8 | Materiales locales sugeridos | 🟡 P1 | ⚠️ Si da tiempo |
| 9 | Citas textuales del CNEB oficial | 🟡 P1 | ⚠️ Si da tiempo |
| 10 | Generación de unidad con N sesiones | 🟢 P2 | ❌ Post-hackathon |
| 11 | Banco de sesiones reusables | 🟢 P2 | ❌ Post-hackathon |
| 12 | Modo offline para zonas sin internet | 🟢 P2 | ❌ Post-hackathon |
| 13 | App móvil | 🟢 P2 | ❌ Post-hackathon |
| 14 | Generación de Programación Curricular Anual completa | 🟢 P2 | ❌ Post-hackathon |
| 15 | Adaptación automática para alumnos con NEE | 🟢 P2 | ❌ Post-hackathon |
| 16 | Soporte multi-área (CyT, Matemática, Comunicación, etc.) | 🟢 P2 | ❌ Post-hackathon |

---

## Definición de "MVP listo"

YachAI v0 está listo cuando:

1. Un docente puede ingresar área + tema + ciclos + contexto + notas estudiantes.
2. Los 4 agentes corren end-to-end sin error.
3. La ficha final muestra los 5 P0 (criterios diferenciados, secuencia diferenciada, contextualización, propósito por ciclo, output imprimible).
4. La ficha se ve como un documento pedagógico oficial (tipografía seria, estructura MINEDU).
5. El demo se puede ejecutar 20 veces seguidas y falla máximo 1.

---

## Visión post-hackathon

> Pitch line del slide 5: _"Hoy: sesiones diferenciadas por ciclo en menos de un minuto. Mañana: unidades completas. Pasado: programaciones anuales enteras. La arquitectura multi-agente escala."_

### Corto plazo (semanas 1-4 post-hackathon)

- **Generación de Unidad de Aprendizaje** con N sesiones planificadas (estructura recursiva: los mismos 4 agentes corren primero a nivel unidad, luego a nivel sesión).
- **Soporte multi-área**: Comunicación, Matemática, Personal Social, Arte y Cultura, Educación Física.
- **Banco de sesiones** validadas por la comunidad docente.
- **Piloto con docentes de UNACEM** (Alfonso abrió la puerta — ver [TEAM.md](./TEAM.md)).

### Medio plazo (3-6 meses)

- **Programación Curricular Anual** completa generada por unidad temática del año.
- **Modo offline** o app móvil ligera para zonas sin internet (ENDO 2021: 44.7% de docentes rurales no tiene internet en casa).
- **Adaptación NEE** (necesidades educativas especiales).

### Largo plazo (6+ meses)

- Expansión a **secundaria** (3 ciclos del nivel secundaria: VI, VII).
- Expansión a **nivel inicial**.
- Modelo escalable a otras realidades educativas de **Latinoamérica**.

---

## Por qué este roadmap protege al MVP

Cada feature P2 que descartamos para el hackathon se vuelve munición narrativa en el pitch (slide 5). El equipo no las construye HOY, pero las menciona como visión — eso muestra ambición sin comprometer la ejecución de las 8 horas.

**Regla de oro durante el hackathon:** si alguien quiere "agregar una cosita más" después de la hora 5 → revisar este doc, recordar P0, decir no.
