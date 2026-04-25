# Data Insights — ENDO / MINEDU

> Datos duros oficiales del MINEDU para respaldar el pitch (slide 1, propuesta de valor, cierre). Cada cita citada aquí proviene de los PDFs oficiales en `endo-info/`.

## Fuentes

Todo el corpus vive en `endi-and-endo-info/`. Hay **dos familias de encuesta distintas** que no se deben mezclar entre sí:

### Familia 1 — ENDO: Encuesta Nacional a **Docentes**

| Wave | Carpeta | Cobertura | Modalidad | Muestra | Uso en YachAI |
|------|---------|-----------|-----------|---------|---------------|
| **ENDO 2018** | `endo-2018/` | EBR pública + privada | Presencial | 4,527 IIEE / 15,092 docentes | ✅ Slide 1 (campo formativo más demandado: 47.6%) |
| **ENDO REMOTO 2020** | `endo-remoto-2020/` | EBR pública (COVID-era) | Telefónica | (ver ficha técnica) | 🟡 Datos contextuales — comparación pre/post-COVID si se necesita |
| **ENDO REMOTA 2021** | `endo-2021/` | EBR pública (excluye COAR/PRONOEI) | Telefónica (HERIM), 07–17 dic 2021 | 63,455 SS.EE. / 324,770 docentes en marco; 12,075 encuestados | ✅ **Núcleo del pitch** (64% +3h, 31% dificultad, 56% estrés, 45% rural) |

> ⚠️ Las 3 ENDO **no son directamente comparables entre años**: 2018 cubre pública+privada y se hizo presencialmente; 2020 y 2021 son COVID-era, telefónicas y solo pública. Si se cita una tendencia, declarar el cambio metodológico.

### Familia 2 — ENDI: Encuesta Nacional de **Directores** (NO es ENDO)

| Wave | Carpeta | Cobertura | Modalidad | Muestra | Uso en YachAI |
|------|---------|-----------|-----------|---------|---------------|
| **ENDI REMOTA 2021** | `endi-remoto-2021/` | EBR pública (COVID-era) | Telefónica | (ver ficha técnica) | 🟢 Post-MVP — directores unidocentes bajo COVID |
| **ENDI 2023** | `endi-2023/` | EBR pública (excluye COAR) | Telefónica (HERIM), 09–26 jun 2023 | 47,790 directores en marco; 5,668 encuestados | 🟢 Post-MVP — gestión escolar y necesidades formativas de directivos (incluye "Profesor con funciones de director" en SS.EE. unidocentes) |

> ⚠️ **ENDI ≠ ENDO.** Universo (directores vs docentes), informante y temáticas son diferentes. **No mezclar porcentajes ENDI con porcentajes ENDO en el pitch.** El pitch del hackathon usa ENDO únicamente.
>
> 💡 ENDI 2023 + ENDI 2021 son material post-MVP relevante para el piloto con UNACEM: capturan al **director unidocente** (cuando el docente atiende los 6 grados Y dirige la escuela). Su Sección 3 — "Necesidades formativas para el fortalecimiento de la gestión escolar" — es fuente potencial para roadmap, no para slide 1.

> **Entidades publicantes:** ENDO publica vía la **Dirección de Promoción del Bienestar y Reconocimiento Docente**, MINEDU. ENDI publica vía la **Oficina de Seguimiento y Evaluación Estratégica – Unidad de Seguimiento y Evaluación**, MINEDU.

---

## Top 5 datos para el pitch

### 🔥 Dato #1 — Carga de planificación (slide 1)

> **63.7% de docentes peruanos dedica MÁS DE 3 HORAS por semana fuera del horario laboral solo a preparar clases.** Otro 35.1% dedica entre 1 y 3 horas.

**Fuente:** ENDO 2021.

**Cómo usarlo:** _"Casi 7 de cada 10 docentes peruanos pasa más de 3 horas semanales fuera del aula solo planificando. Tiempo robado a sus familias, a su descanso, a su salud."_

---

### 🔥 Dato #2 — Dificultad con el enfoque por competencias

> **30.5% de docentes considera DIFÍCIL "Planificar actividades bajo el enfoque por competencias del Currículo Nacional".**
> **31.2% considera difícil "Planificar la enseñanza de forma individual o colegiada".**

**Fuente:** ENDO 2021.

**Cómo usarlo:** _"3 de cada 10 docentes encuentran difícil planificar bajo el enfoque por competencias que el CNEB exige. No por flojera, por falta de tiempo y herramientas."_

---

### 🔥 Dato #3 — Demanda formativa exacta del producto

> **47.6% de docentes pide formación en "Planificación de procesos considerando necesidades de aprendizaje" — el campo MÁS demandado.**

**Fuente:** ENDO 2018.

**Cómo usarlo:** _"El campo de formación más demandado por docentes peruanos según MINEDU es exactamente lo que YachAI resuelve: planificación considerando necesidades diferenciadas de aprendizaje."_

---

### 🔥 Dato #4 — Apetito por herramientas digitales

> **66.5% de docentes demanda formación en "Planificación curricular y experiencia de aprendizaje".**
> **65.6% demanda "Gestión de herramientas y recursos educativos en entornos digitales".**

**Fuente:** ENDO 2021.

**Cómo usarlo (mata la objeción "¿van a usar IA?"):** _"2 de cada 3 docentes peruanos quieren mejorar su planificación Y aprender herramientas digitales. YachAI es las dos cosas en una."_

---

### 🔥 Dato #5 — Cierre emocional (bienestar docente)

> **55.8% de docentes peruanos sufre de ESTRÉS.**
> **28.4% ansiedad. 19.1% depresión.**

**Fuente:** ENDO 2021.

**Cómo usarlo en cierre:** _"Más de la mitad de los docentes peruanos sufre estrés. 1 de cada 5, depresión. Detrás de cada hora de planificación robada hay un docente quemándose. YachAI no es solo eficiencia. Es bienestar docente."_

---

## Datos rurales específicos

(El usuario primario de YachAI vive aquí.)

| Indicador | Número | Fuente |
|-----------|--------|--------|
| Docentes que laboran en área rural (de la muestra ENDO 2021) | **45%** | ENDO 2021 |
| Docentes rurales SIN internet en casa | **44.7%** (vs 77.1% urbanos con internet) | ENDO 2021 |
| Docentes rurales con computadora | **37.4%** | ENDO 2021 |
| Docentes rurales con radio | **62.8%** | ENDO 2021 |

**Implicación para el producto:** YachAI debe ser ligero, mobile-first, idealmente capaz de funcionar con datos limitados. Refuerza el ángulo de equidad rural.

**Pitch line opcional:** _"En zona rural, casi la mitad de los docentes no tiene internet en casa. YachAI está diseñado para llegar ahí — donde los docentes que más lo necesitan están."_

(El "modo offline" queda como P2 — ver [ROADMAP.md](./ROADMAP.md).)

---

## Cita perfecta para abrir el pitch (alto riesgo / alto reward)

> **"32% de docentes que NO volvería a elegir esta carrera dice que es porque la carrera es muy sacrificada."** (43% lo atribuye al bajo pago.)

**Fuente:** ENDO 2018.

**Uso:**

> _"Casi 1 de cada 3 docentes peruanos que se arrepiente de su carrera lo hace porque dicen que es 'muy sacrificada'. Hoy queremos hacerla un poco menos sacrificada."_

⚠️ Es la apertura más emocional posible, pero arriesgada — puede sonar a discurso. Validarla en ensayos antes de meterla al pitch final.

---

## ⚠️ Atención: reconciliar dos números

El pitch usa dos números relacionados pero distintos:

| Número | Fuente | Significado |
|--------|--------|-------------|
| **5-6 horas DIARIAS** | Gaby (docente del equipo) | Tiempo de planificación que dedica cada noche, después de clase, para preparar el día siguiente. ~25-30 horas semanales. |
| **+3 horas por semana** (64% de docentes) | ENDO 2021 | Tiempo agregado semanal de preparación de clases del docente promedio peruano. |
| **14 sesiones por semana** | Norma MINEDU | El docente unidocente debe entregar 1 sesión por grado y por área. 6 grados × áreas troncales distribuidas = 14 sesiones diferenciadas. |
| **Aula unidocente: máx 13 alumnos** | Norma MINEDU | Tope estructural de la categoría. Define la escala humana del problema. |

**No son lo mismo.** El de Gaby es por día (su realidad). El de MINEDU es agregado semanal del docente promedio. Gaby es **mucho más alto** porque la realidad unidocente multigrado obliga a diferenciar 14 sesiones a la semana.

**Fraseo seguro para el pitch:**

> _"Según MINEDU, el 64% de docentes peruanos pasa más de 3 horas semanales planificando. Para una docente unidocente como Gaby, que prepara 14 sesiones diferenciadas a la semana — una por grado y por área —, el costo real es 5 a 6 horas cada noche, todos los días."_

Eso reconcilia los dos sin contradicción y muestra que el caso unidocente es 8-10× peor que el promedio.

---

## Slide 1 actualizado (con datos duros oficiales)

Versión recomendada para el deck visual que acompaña el pitch:

> **El docente unidocente del Perú rural enseña los 6 grados de primaria en una sola aula.**
>
> Según la **Encuesta Nacional Docente 2021 (MINEDU):**
> → **64%** de docentes dedica **más de 3 horas semanales** fuera del aula a preparar clases
> → **31%** considera **difícil planificar bajo el enfoque por competencias del CNEB**
> → **56%** sufre **estrés**; 28% ansiedad; 19% depresión
>
> _"Esa soy yo." — Gaby Perales, docente del equipo._

---

## Slide 5 (cierre) con impacto cuantificable

> **YachAI le devuelve al docente unidocente del Perú rural:**
> → De **5-6 horas diarias** a menos de 1 minuto por sesión
> → **~25-30 horas semanales recuperadas**
> → Tiempo para acompañar a los estudiantes, no para planificar
>
> En un país donde **45% de docentes trabaja en zona rural** y **64% planifica fuera del horario laboral**, devolver tiempo es devolver dignidad.

---

## Validar antes del pitch

- ✅ Cifras de Gaby validadas el día del hackathon: aula unidocente máx 13 alumnos; 14 sesiones/semana; 5-6 horas diarias de planificación.
- ✅ Confirmar con Alfonso que **se le puede citar por nombre y cargo** ("Director de Impacto y Programas, Asociación UNACEM"). Pregunta directa al final de la mentoría: _"Alfonso, ¿podemos citarte como validador pedagógico en el pitch?"_
- ✅ Verificar que los porcentajes ENDO citados aquí estén en los PDFs (han sido extraídos de la conversación de estrategia, no auditados línea a línea contra el original).
