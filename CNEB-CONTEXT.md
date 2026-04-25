# CNEB — Contexto curricular

> Primer para miembros del equipo no-educadores (devs, designer, estratega) que necesitan entender el lenguaje pedagógico que YachAI maneja.

El **Currículo Nacional de Educación Básica (CNEB)** es el documento oficial del MINEDU del Perú que define qué deben aprender los estudiantes en Educación Básica Regular. YachAI opera **sobre el CNEB Primaria** vigente.

---

## Jerarquía de planificación docente

```
PROGRAMACIÓN CURRICULAR ANUAL
    │
    ├── Unidad de Aprendizaje 1
    │       ├── Sesión 1
    │       ├── Sesión 2
    │       └── Sesión N
    │
    ├── Unidad de Aprendizaje 2
    │       └── ...
    │
    └── Unidad de Aprendizaje N
            └── ...
```

**Importante:** una sesión NO se planifica en el vacío. Se planifica dentro del contexto de su unidad. La unidad tiene un propósito macro, una situación significativa y una secuencia lógica de sesiones.

YachAI v0 (MVP) genera **una sesión** dentro del contexto declarado por el docente. La generación de unidades completas con N sesiones queda como visión post-hackathon — ver [ROADMAP.md](./ROADMAP.md).

---

## Los 3 ciclos de Educación Primaria

| Ciclo | Grados | Edad típica |
|-------|--------|-------------|
| **III** | 1° y 2° | 6-7 años |
| **IV**  | 3° y 4° | 8-9 años |
| **V**   | 5° y 6° | 10-11 años |

Cada ciclo tiene sus propios **estándares de aprendizaje** — el nivel esperado al finalizar el ciclo. Esto es lo que YachAI diferencia: el mismo tema NO se evalúa igual en III que en IV que en V.

---

## Tipos de aula

| Tipo | Descripción |
|------|-------------|
| **Monogrado** | Un solo grado por aula. Realidad típica de zonas urbanas. |
| **Multigrado** | Varios grados en una sola aula, atendidos por uno o más docentes. |
| **Unidocente** | UN docente atiende los **6 grados** de primaria (todos los ciclos: III, IV, V) en una sola aula. **Realidad de muchas escuelas rurales del Perú.** |

**Usuario de YachAI = docente unidocente** (y en menor medida, multigrado).

---

## Enfoque por competencias del MINEDU

El CNEB no se organiza por contenidos sino por **competencias**: capacidades complejas que el estudiante despliega en situaciones reales.

### Estructura de una competencia

```
COMPETENCIA (qué se aprende)
    │
    ├── CAPACIDAD 1
    │       │
    │       └── Desempeño grado 1°
    │       └── Desempeño grado 2°
    │       └── Desempeño grado 3°
    │       └── ...
    │
    ├── CAPACIDAD 2
    │       └── ...
    │
    └── ESTÁNDAR DE APRENDIZAJE (nivel esperado al final de cada ciclo)
```

| Término | Definición operativa |
|---------|----------------------|
| **Competencia** | La habilidad compleja a desarrollar (ej: "Indaga mediante métodos científicos para construir conocimientos"). |
| **Capacidad** | Componentes específicos de la competencia (ej: "Problematiza situaciones"). |
| **Desempeño** | Lo que el estudiante hace, dice o produce, descrito por grado. Es lo más concreto. |
| **Estándar de aprendizaje** | Descripción del nivel esperado al finalizar el ciclo (no por grado, por **ciclo**). |
| **Criterio de evaluación** | Lo que el docente observa para juzgar el avance. **YachAI los genera en el Agente 2.** |

### Niveles de logro (4 niveles)

Cada criterio de evaluación se aplica con 4 niveles:

| Nivel | Significado |
|-------|-------------|
| **Inicio** | El estudiante apenas se aproxima al desempeño esperado. |
| **Proceso** | Lo está logrando con apoyo. |
| **Logrado** | Demuestra el desempeño esperado para su grado/ciclo. |
| **Destacado** | Supera lo esperado. |

---

## Glosario de términos clave

| Término | Significado |
|---------|-------------|
| **Sesión de aprendizaje** | Una clase específica (típicamente 90 minutos en primaria). Tiene inicio, desarrollo y cierre. |
| **Unidad de aprendizaje** | Conjunto de sesiones (típicamente 4-8) con un propósito común y un producto final. Dura semanas. |
| **Programación curricular anual** | El plan completo del año, organizado en unidades. |
| **Situación significativa** | El contexto real del territorio que motiva el aprendizaje. Es lo que aterriza la unidad/sesión. |
| **Propósito de aprendizaje** | Lo que se espera que aprenda el estudiante en esta sesión/unidad. En aula multigrado, hay un propósito por ciclo presente. |
| **Secuencia didáctica** | La estructura interna de la sesión: inicio → desarrollo → cierre, cada uno con duración y actividad. |
| **Gestión multigrado** | Las estrategias que usa el docente para atender varios ciclos en simultáneo. Ej: ciclo III hace una actividad autónoma mientras docente trabaja con ciclo V, luego rotan. |
| **Ficha de sesión** | El documento que el docente lleva al aula. Es el output final de YachAI. |
| **Rúbrica de evaluación** | Tabla con criterios + niveles de logro. YachAI genera **3 rúbricas diferenciadas**, una por ciclo. |
| **CNEB** | Currículo Nacional de Educación Básica del MINEDU. |
| **MINEDU** | Ministerio de Educación del Perú. |
| **CNE** | Consejo Nacional de Educación (referencia ocasional). |
| **NEE** | Necesidades Educativas Especiales (post-hackathon). |
| **IE** | Institución Educativa (la escuela). |

---

## Áreas curriculares de primaria (CNEB)

YachAI MVP soporta **una** sesión de **una** área. Las áreas curriculares oficiales:

- Comunicación
- Matemática
- Ciencia y Tecnología (CyT)
- Personal Social
- Arte y Cultura
- Educación Física
- Educación Religiosa
- Inglés (en algunos casos)
- Castellano como Segunda Lengua (CSL) o lengua originaria (en EIB)

> Para el demo del hackathon, Gaby elegirá UN área específica con un caso real suyo.

---

## Documento oficial

El **CNEB Primaria** vigente debe vivir en:

```
public/cneb-primaria.pdf
```

Se carga **una sola vez** como `document` block (PDF base64) en cada llamada al **Agente 1** (Investigador Curricular). Esto le da al sistema fidelidad curricular oficial — defensa ante el jurado: _"Nuestro Agente Investigador trabaja sobre el documento oficial del CNEB de primaria del MINEDU, garantizando 100% de fidelidad curricular."_

> ⚠️ El equipo debe descargar el PDF oficial de minedu.gob.pe antes del hackathon. Si no se consigue a tiempo, Gaby tiene una versión impresa.

---

## Lecturas mínimas para el equipo no-educador

Si tienes 15 minutos para entender lo esencial:

1. Esta página entera (CNEB-CONTEXT.md).
2. La introducción del CNEB Primaria (primeras ~10 páginas del PDF oficial).
3. El cuadro de **estándares de aprendizaje** del área que vas a usar en el demo.

Si tienes 5 minutos:

1. La jerarquía (Programación → Unidad → Sesión).
2. Los 3 ciclos.
3. La cadena Competencia → Capacidad → Desempeño → Estándar → Criterio.
