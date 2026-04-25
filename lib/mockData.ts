/**
 * Datos pre-generados para el demo cuando no hay API key (modo MOCK)
 * o como Plan B si la API falla en vivo.
 *
 * Caso: Ciencia y Tecnología, "El ciclo del agua en la sierra",
 * aula unidocente con ciclos III, IV y V, comunidad ganadera de Cajamarca.
 *
 * Reemplazar con la salida real del caso de Gaby una vez que el equipo
 * tenga la API key y el caso afinado.
 */

import type {
  CriteriosDiferenciados,
  MatrizCurricular,
  SesionDisenada,
} from "../types/sesion";

export const MOCK_MATRIZ: MatrizCurricular = {
  matriz_curricular: [
    {
      ciclo: "III",
      competencias: [
        {
          nombre: "Indaga mediante métodos científicos para construir conocimientos",
          descripcion:
            "El estudiante explora hechos y fenómenos del entorno natural a partir de preguntas, observación directa y registro sencillo.",
          capacidades: [
            "Problematiza situaciones para hacer indagación",
            "Diseña estrategias para hacer indagación",
            "Genera y registra datos e información",
            "Analiza datos e información",
            "Evalúa y comunica el proceso y los resultados de su indagación",
          ],
          desempenos_por_grado: {
            "1ro": [
              "Hace preguntas sobre hechos y fenómenos naturales del entorno (lluvia, neblina, río).",
              "Describe lo que observa con sus propias palabras y dibujos.",
            ],
            "2do": [
              "Propone hipótesis sencillas sobre por qué llueve o por qué se forma la neblina.",
              "Registra lo observado mediante dibujos y palabras clave.",
            ],
          },
        },
      ],
      estandar_de_aprendizaje:
        "Explora hechos y fenómenos del entorno natural; hace preguntas, propone respuestas posibles, comunica oralmente y mediante dibujos sus hallazgos.",
    },
    {
      ciclo: "IV",
      competencias: [
        {
          nombre: "Indaga mediante métodos científicos para construir conocimientos",
          descripcion:
            "El estudiante diseña pequeñas indagaciones, registra datos en tablas y comunica conclusiones simples sobre fenómenos naturales locales.",
          capacidades: [
            "Problematiza situaciones para hacer indagación",
            "Diseña estrategias para hacer indagación",
            "Genera y registra datos e información",
            "Analiza datos e información",
            "Evalúa y comunica el proceso y los resultados",
          ],
          desempenos_por_grado: {
            "3ro": [
              "Formula preguntas sobre el comportamiento del agua en su comunidad y propone explicaciones.",
              "Diseña estrategias para observar y medir variables sencillas (cantidad de lluvia, temperatura).",
            ],
            "4to": [
              "Construye conclusiones causales simples a partir de datos registrados.",
              "Comunica resultados utilizando tablas, dibujos rotulados y oralidad estructurada.",
            ],
          },
        },
      ],
      estandar_de_aprendizaje:
        "Indaga al ejecutar un plan que considera variables, registrar datos y comunicar resultados. Construye explicaciones que relacionan causas y efectos en fenómenos del entorno.",
    },
    {
      ciclo: "V",
      competencias: [
        {
          nombre: "Indaga mediante métodos científicos para construir conocimientos",
          descripcion:
            "El estudiante argumenta sus conclusiones con evidencia, contrasta con fuentes y propone aplicaciones para su comunidad.",
          capacidades: [
            "Problematiza situaciones para hacer indagación",
            "Diseña estrategias para hacer indagación",
            "Genera y registra datos e información",
            "Analiza datos e información",
            "Evalúa y comunica el proceso y los resultados",
          ],
          desempenos_por_grado: {
            "5to": [
              "Justifica con evidencia las relaciones causales del ciclo del agua en su territorio.",
              "Contrasta sus hallazgos con fuentes confiables y reformula explicaciones.",
            ],
            "6to": [
              "Argumenta una postura sobre el cuidado del agua a partir de evidencia recogida.",
              "Propone acciones concretas para su comunidad sustentadas en datos.",
            ],
          },
        },
      ],
      estandar_de_aprendizaje:
        "Indaga al diseñar y ejecutar un plan, contrasta datos con fuentes y construye argumentos respaldados en evidencia para sustentar conclusiones y propuestas de acción.",
    },
  ],
  fuente: "CNEB Primaria, MINEDU",
};

export const MOCK_CRITERIOS: CriteriosDiferenciados = {
  criterios_diferenciados: [
    {
      ciclo: "III",
      criterios: [
        {
          criterio:
            "Identifica los lugares de la comunidad donde aparece el agua (río, manantial, lluvia, neblina) en una salida observacional.",
          desempeno_cneb_origen:
            "Hace preguntas sobre hechos y fenómenos naturales del entorno y describe lo que observa.",
          evidencia_de_logro:
            "El estudiante señala con el dedo o nombra al menos 3 lugares donde aparece el agua y los dibuja en su cuaderno.",
          niveles_de_logro: {
            inicio:
              "Reconoce el agua solo en uno o dos lugares con apoyo del docente.",
            proceso:
              "Identifica 2-3 lugares y los nombra oralmente, aún con dibujos imprecisos.",
            logrado:
              "Identifica al menos 3 lugares, los nombra y los dibuja reconociblemente.",
            destacado:
              "Identifica más de 3 lugares y los relaciona con su uso (beber, regar, lavar).",
          },
          instrumento_sugerido: "Lista de cotejo con dibujo del cuaderno",
        },
      ],
    },
    {
      ciclo: "IV",
      criterios: [
        {
          criterio:
            "Analiza qué pasa con el agua a lo largo de un día en su comunidad, registrando temperatura y observaciones en una tabla simple.",
          desempeno_cneb_origen:
            "Diseña estrategias para observar y medir variables sencillas; comunica resultados utilizando tablas y oralidad estructurada.",
          evidencia_de_logro:
            "El estudiante completa una tabla de 3 momentos del día con temperatura aproximada y describe oralmente qué cambió.",
          niveles_de_logro: {
            inicio:
              "Llena la tabla parcialmente con apoyo, sin describir cambios.",
            proceso:
              "Llena la tabla completa pero no relaciona los cambios entre momentos.",
            logrado:
              "Llena la tabla y describe oralmente al menos un cambio causal entre momentos del día.",
            destacado:
              "Relaciona dos o más cambios y propone una explicación inicial (\"se evaporó porque hizo más calor\").",
          },
          instrumento_sugerido: "Rúbrica de tabla de observación",
        },
      ],
    },
    {
      ciclo: "V",
      criterios: [
        {
          criterio:
            "Argumenta con evidencia recogida cómo el ciclo del agua afecta la actividad ganadera de su comunidad y propone una acción de cuidado.",
          desempeno_cneb_origen:
            "Justifica con evidencia las relaciones causales del ciclo del agua y propone acciones concretas sustentadas en datos.",
          evidencia_de_logro:
            "El estudiante presenta oralmente o por escrito al menos 2 evidencias propias y 1 propuesta de acción factible.",
          niveles_de_logro: {
            inicio:
              "Menciona el ciclo del agua sin conectar con la actividad ganadera.",
            proceso:
              "Conecta el ciclo del agua con la ganadería pero sin proponer acción.",
            logrado:
              "Argumenta con 2 evidencias y propone una acción factible para su comunidad.",
            destacado:
              "Argumenta con 3+ evidencias, contrasta con una fuente confiable y propone una acción medible en el tiempo.",
          },
          instrumento_sugerido: "Rúbrica argumentativa + portafolio",
        },
      ],
    },
  ],
  progresion_pedagogica: {
    del_III_al_IV:
      "El estudiante pasa de identificar y nombrar fenómenos visibles del agua, a registrar variables a lo largo del tiempo y describir cambios causales simples.",
    del_IV_al_V:
      "El estudiante pasa de describir cambios observados, a argumentar relaciones causales con evidencia recogida y proponer acciones de cuidado del recurso en su comunidad.",
  },
  alertas_para_el_docente: [
    "Estudiantes de III pueden confundir 'lluvia' con 'río' — usar la observación directa más que la explicación verbal.",
    "Estudiantes de IV registran datos sin interpretar; modelar oralmente la pregunta '¿qué cambió?' al cierre de cada observación.",
    "Estudiantes de V tienden a opinar sin evidencia; exigir que toda afirmación venga acompañada de un dato observado por ellos.",
  ],
};

export const MOCK_SESION: SesionDisenada = {
  sesion: {
    titulo: "El viaje del agua en nuestra comunidad ganadera",
    duracion: "60 minutos",
    proposito_de_aprendizaje_por_ciclo: [
      {
        ciclo: "III",
        proposito:
          "Que los estudiantes identifiquen dónde aparece el agua en su comunidad y la representen mediante dibujos y palabras.",
      },
      {
        ciclo: "IV",
        proposito:
          "Que los estudiantes registren observaciones del agua a lo largo del día y describan los cambios observados.",
      },
      {
        ciclo: "V",
        proposito:
          "Que los estudiantes argumenten cómo el ciclo del agua impacta la actividad ganadera local y propongan una acción de cuidado.",
      },
    ],
    secuencia_didactica: {
      inicio: {
        duracion_minutos: 15,
        procesos_didacticos: [
          "Planteamiento del problema",
          "Planteamiento de hipótesis",
        ],
        actividad_general:
          "Salida breve al patio para plantear el problema de indagación a partir de la observación directa: ¿de dónde viene y a dónde va el agua de nuestra comunidad? Cada ciclo formula una hipótesis inicial según su nivel.",
        diferenciacion_por_ciclo: [
          {
            ciclo: "III",
            actividad:
              "Plantean oralmente qué creen que pasa con el agua que ven (lluvia, río, manantial) y dónde más han visto agua.",
            andamiaje:
              "El docente formula la pregunta guía y registra las hipótesis en la pizarra con palabras clave y dibujos.",
          },
          {
            ciclo: "IV",
            actividad:
              "Escriben en su cuaderno una hipótesis simple: '¿qué creen que le pasa al agua durante el día?'.",
            andamiaje:
              "El docente entrega un esquema de tres columnas (lugar / hora / hipótesis) y modela un ejemplo.",
          },
          {
            ciclo: "V",
            actividad:
              "Formulan dos hipótesis comparadas sobre cómo el ciclo del agua afecta la actividad ganadera local; las discuten con un compañero.",
            andamiaje:
              "El docente propone una pregunta detonante: '¿de dónde viene el agua que toman las vacas del corral en época seca?'",
          },
        ],
      },
      desarrollo: {
        duracion_minutos: 30,
        procesos_didacticos: [
          "Elaboración del plan de indagación",
          "Recojo de datos y análisis de resultados",
        ],
        actividad_general:
          "Cada ciclo ejecuta un plan de indagación diferenciado: define qué observar, recoge datos en el formato propio de su ciclo y comienza a analizarlos en relación con la hipótesis planteada en el Inicio.",
        diferenciacion_por_ciclo: [
          {
            ciclo: "III",
            actividad:
              "Dibujan un mapa simple de la comunidad marcando los lugares donde encontraron agua durante la salida y nombran cada lugar.",
            andamiaje:
              "Plantilla con siluetas básicas (cerro, río, casa, corral) que ellos completan; el docente repite los nombres para reforzar vocabulario.",
          },
          {
            ciclo: "IV",
            actividad:
              "Construyen una tabla de 3 momentos del día (mañana, mediodía, tarde) registrando dónde está el agua y la temperatura aproximada (termómetro casero o sensación).",
            andamiaje:
              "El docente modela el llenado de la primera fila y verifica que cada estudiante registre al menos un cambio observado.",
          },
          {
            ciclo: "V",
            actividad:
              "Elaboran un mapa-diagrama del ciclo del agua local conectando manantial, río, lluvia y evaporación, e identifican qué fase impacta más a la actividad ganadera.",
            andamiaje:
              "El docente entrega tarjetas con los elementos del ciclo para que las conecten con flechas y exige al menos una evidencia observada por afirmación.",
          },
        ],
      },
      cierre: {
        duracion_minutos: 15,
        procesos_didacticos: [
          "Estructuración del saber construido",
          "Evaluación y comunicación",
        ],
        actividad_general:
          "Cada ciclo comunica sus hallazgos al aula y los contrasta con su hipótesis inicial. El docente guía la estructuración del saber haciendo visible la progresión de complejidad entre ciclos.",
        diferenciacion_por_ciclo: [
          {
            ciclo: "III",
            actividad:
              "Muestran su dibujo y nombran 2 lugares donde encontraron agua; comparan con su hipótesis inicial.",
            andamiaje:
              "El docente refuerza vocabulario y pregunta '¿coincidió con lo que pensabas?'.",
          },
          {
            ciclo: "IV",
            actividad:
              "Leen una fila de su tabla, dicen qué cambió entre la mañana y la tarde y contrastan con su hipótesis.",
            andamiaje:
              "Pregunta de apoyo del docente: '¿por qué crees que cambió?'.",
          },
          {
            ciclo: "V",
            actividad:
              "Presentan su mapa-diagrama, contrastan con la hipótesis y proponen una acción concreta de cuidado del agua en el corral.",
            andamiaje:
              "El docente pregunta: '¿qué evidencia recogida hoy respalda tu propuesta?'.",
          },
        ],
      },
    },
    actividades_vivenciales: [
      "Salida al patio para observar el cielo, el suelo y, si es visible, el río o el manantial cercano.",
      "Uso del corral familiar como referencia de cómo el ganado depende del agua disponible.",
      "Recolección de testimonios cortos de la familia sobre cómo se llevaba el agua a los animales antes y ahora.",
    ],
    gestion_multigrado: [
      {
        momento: "Inicio (15 min)",
        ciclo_III: "Salida guiada con docente, observación dirigida.",
        ciclo_IV: "Salida con tabla en mano, registro autónomo.",
        ciclo_V: "Salida con tarjetas de pregunta, discusión en parejas.",
        rol_docente:
          "Acompaña principalmente al ciclo III; verifica que IV y V tengan materiales antes de salir.",
      },
      {
        momento: "Desarrollo (30 min)",
        ciclo_III: "Dibujo guiado con plantilla en mesa común.",
        ciclo_IV: "Tabla autónoma en sus cuadernos.",
        ciclo_V: "Construcción de mapa-diagrama en grupo pequeño.",
        rol_docente:
          "Rota cada 10 min: arranca con III (modelado), pasa a IV (revisar registro), termina con V (cuestionar evidencia).",
      },
      {
        momento: "Cierre (15 min)",
        ciclo_III: "Comparte oralmente su dibujo (1-2 min cada uno).",
        ciclo_IV: "Lee una fila de su tabla y comenta cambio.",
        ciclo_V: "Presenta mapa-diagrama y propuesta de acción.",
        rol_docente:
          "Modera el plenario, reformula, vincula los 3 productos para mostrar la progresión entre ciclos.",
      },
    ],
    materiales_locales: [
      "Hojas grandes de papel (afiche o reciclado).",
      "Lápices de colores y plumones disponibles en aula.",
      "Termómetro casero (botella con agua y marca de nivel) o sensación para 4to.",
      "Tarjetas con dibujos del entorno (cerro, río, casa, corral) para ciclos III y V.",
      "Cuadernos de los estudiantes y la mirada del docente como instrumento principal.",
    ],
  },
};

const fichaMd = `# SESIÓN DE APRENDIZAJE

## I. Datos generales

- **Área:** Ciencia y Tecnología
- **Tipo de aula:** Unidocente
- **Ciclos presentes:** III · IV · V
- **Duración:** 60 minutos
- **Contexto territorial:** Comunidad rural ganadera de la sierra de Cajamarca, ~3,200 msnm.

## II. Propósito de aprendizaje

| Ciclo | Propósito |
|-------|-----------|
| **III** | Que los estudiantes identifiquen dónde aparece el agua en su comunidad y la representen mediante dibujos y palabras. |
| **IV** | Que los estudiantes registren observaciones del agua a lo largo del día y describan los cambios observados. |
| **V** | Que los estudiantes argumenten cómo el ciclo del agua impacta la actividad ganadera local y propongan una acción de cuidado. |

## III. Competencias, capacidades y desempeños

**Competencia (común a los 3 ciclos):** _Indaga mediante métodos científicos para construir conocimientos._

| Ciclo | Capacidad central | Desempeño esperado |
|-------|-------------------|--------------------|
| III   | Genera y registra datos | Hace preguntas y describe lo que observa con sus propias palabras y dibujos. |
| IV    | Diseña estrategias y analiza datos | Mide variables sencillas y comunica resultados con tablas y oralidad estructurada. |
| V     | Evalúa y comunica con evidencia | Justifica con evidencia las relaciones causales y propone acciones concretas. |

> _Fuente: CNEB Primaria, MINEDU._

## IV. Criterios de evaluación diferenciados

### Ciclo III
**Criterio:** Identifica los lugares de la comunidad donde aparece el agua (río, manantial, lluvia, neblina).
- **Inicio:** Reconoce el agua solo en uno o dos lugares con apoyo.
- **Proceso:** Identifica 2-3 lugares y los nombra oralmente.
- **Logrado:** Identifica al menos 3 lugares, los nombra y los dibuja reconociblemente.
- **Destacado:** Identifica más de 3 lugares y los relaciona con su uso (beber, regar, lavar).
- _Instrumento:_ Lista de cotejo con dibujo del cuaderno.

### Ciclo IV
**Criterio:** Analiza qué pasa con el agua a lo largo de un día, registrando temperatura y observaciones en una tabla simple.
- **Inicio:** Llena la tabla parcialmente con apoyo, sin describir cambios.
- **Proceso:** Llena la tabla completa pero no relaciona cambios.
- **Logrado:** Llena la tabla y describe al menos un cambio causal.
- **Destacado:** Relaciona dos o más cambios y propone una explicación inicial.
- _Instrumento:_ Rúbrica de tabla de observación.

### Ciclo V
**Criterio:** Argumenta con evidencia recogida cómo el ciclo del agua afecta la actividad ganadera de su comunidad y propone una acción de cuidado.
- **Inicio:** Menciona el ciclo del agua sin conectar con la ganadería.
- **Proceso:** Conecta ciclo del agua con ganadería pero sin proponer acción.
- **Logrado:** Argumenta con 2 evidencias y propone una acción factible.
- **Destacado:** Argumenta con 3+ evidencias, contrasta con fuente confiable y propone acción medible.
- _Instrumento:_ Rúbrica argumentativa + portafolio.

## V. Secuencia didáctica

> **Competencia abordada:** _Indaga mediante métodos científicos para construir conocimientos._
> **Procesos didácticos del CNEB para esta competencia:** Planteamiento del problema · Planteamiento de hipótesis · Elaboración del plan de indagación · Recojo de datos y análisis · Estructuración del saber · Evaluación y comunicación.

### Inicio (15 min) — Planteamiento del problema y de hipótesis
**Procesos didácticos:** Planteamiento del problema · Planteamiento de hipótesis
**Actividad general:** salida breve al patio para plantear el problema de indagación: ¿de dónde viene y a dónde va el agua de nuestra comunidad? Cada ciclo formula una hipótesis inicial según su nivel.

| Ciclo | Actividad | Andamiaje |
|-------|-----------|-----------|
| III | Plantean oralmente qué creen que pasa con el agua y dónde más la han visto. | Docente formula la pregunta guía y registra hipótesis con palabras clave + dibujos. |
| IV | Escriben en su cuaderno una hipótesis simple: '¿qué le pasa al agua durante el día?'. | Esquema de 3 columnas (lugar / hora / hipótesis); docente modela un ejemplo. |
| V | Formulan dos hipótesis comparadas sobre cómo el ciclo del agua afecta la ganadería local. | Pregunta detonante: '¿de dónde viene el agua que toman las vacas en época seca?'. |

### Desarrollo (30 min) — Elaboración del plan e indagación
**Procesos didácticos:** Elaboración del plan de indagación · Recojo de datos y análisis de resultados
**Actividad general:** cada ciclo ejecuta un plan de indagación diferenciado, recoge datos en el formato de su ciclo y los analiza contra la hipótesis del Inicio.

| Ciclo | Actividad | Andamiaje |
|-------|-----------|-----------|
| III | Dibujan un mapa simple de la comunidad marcando los lugares donde hay agua. | Plantilla con siluetas básicas (cerro, río, casa, corral); docente refuerza vocabulario. |
| IV | Tabla de 3 momentos del día con dónde está el agua y temperatura aproximada. | Docente modela la primera fila y exige al menos un cambio observado. |
| V | Mapa-diagrama del ciclo del agua local conectado al impacto sobre la actividad ganadera. | Tarjetas con elementos del ciclo para conectar con flechas; exige una evidencia por afirmación. |

### Cierre (15 min) — Estructuración del saber y comunicación
**Procesos didácticos:** Estructuración del saber construido · Evaluación y comunicación
**Actividad general:** cada ciclo comunica sus hallazgos al aula y los contrasta con la hipótesis inicial; el docente hace visible la progresión entre ciclos.

| Ciclo | Actividad | Andamiaje |
|-------|-----------|-----------|
| III | Muestra su dibujo y nombra 2 lugares; compara con su hipótesis inicial. | Docente refuerza vocabulario y pregunta '¿coincidió con lo que pensabas?'. |
| IV | Lee una fila de su tabla, dice qué cambió y contrasta con hipótesis. | Pregunta '¿por qué crees que cambió?'. |
| V | Presenta mapa-diagrama, contrasta con hipótesis y propone acción de cuidado. | Pregunta '¿qué evidencia recogida hoy respalda tu propuesta?'. |

## VI. Gestión multigrado

| Momento | Ciclo III | Ciclo IV | Ciclo V | Rol del docente |
|---------|-----------|----------|---------|-----------------|
| Inicio (15') | Salida guiada con docente. | Salida con tabla, registro autónomo. | Salida con tarjetas de pregunta. | Acompaña principalmente al III. |
| Desarrollo (30') | Dibujo guiado en mesa común. | Tabla autónoma. | Mapa-diagrama en grupo. | Rota cada 10 min: III → IV → V. |
| Cierre (15') | Comparte dibujo. | Comparte tabla. | Presenta mapa y propuesta. | Modera el plenario y vincula los 3 productos. |

## VII. Materiales y recursos

- Hojas grandes de papel (afiche o reciclado).
- Lápices de colores y plumones disponibles en aula.
- Termómetro casero (botella con marca de nivel) o sensación para 4to.
- Tarjetas con dibujos del entorno (cerro, río, casa, corral) para III y V.
- Cuadernos de los estudiantes y la mirada del docente como instrumento principal.

## VIII. Actividades vivenciales sugeridas

- Salida al patio para observar el cielo, el suelo y, si es visible, el río o manantial.
- Uso del corral familiar como referencia de cómo el ganado depende del agua.
- Recolección de testimonios cortos de la familia sobre cómo se llevaba el agua antes y ahora.

## IX. Alertas pedagógicas

- Estudiantes de III pueden confundir "lluvia" con "río" — usar observación directa más que explicación verbal.
- Estudiantes de IV registran datos sin interpretar; modelar oralmente la pregunta "¿qué cambió?" al cierre.
- Estudiantes de V tienden a opinar sin evidencia; exigir que toda afirmación venga acompañada de un dato observado por ellos.
`;

export const MOCK_FICHA_MD = fichaMd;
