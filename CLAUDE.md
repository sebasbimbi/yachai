# CLAUDE.md — YachAI

Reglas de contexto para Claude Code. Lee este archivo antes de tocar cualquier archivo del proyecto.

> **Documentación complementaria** (en este mismo directorio):
> [README.md](./README.md) · [PROBLEM.md](./PROBLEM.md) · [PRODUCT.md](./PRODUCT.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [PITCH.md](./PITCH.md) · [ROADMAP.md](./ROADMAP.md) · [TEAM.md](./TEAM.md) · [CNEB-CONTEXT.md](./CNEB-CONTEXT.md) · [DATA-INSIGHTS.md](./DATA-INSIGHTS.md)

---

## Qué es este proyecto

**YachAI** es una herramienta web de inteligencia artificial para docentes unidocentes y multigrado de zonas rurales del Perú. Permite generar automáticamente sesiones de aprendizaje diferenciadas por ciclo (III, IV y V del CNEB), contextualizadas al entorno rural del estudiante, con criterios de evaluación observables alineados al Currículo Nacional de Educación Básica (CNEB) del MINEDU.

**Problema que resuelve:** Un docente unidocente atiende los 6 grados de primaria en una sola aula (máx 13 alumnos por norma MINEDU). El MINEDU le exige 1 sesión por grado y por área — 14 sesiones diferenciadas por semana. Planificarlas manualmente le toma entre **5 y 6 horas diarias** después de clase. YachAI reduce el diseño de cada sesión a **menos de 1 minuto**.

**Validación pedagógica:** Alfonso Accinelli, **Director of Impact and Programs — Asociación UNACEM**. 10+ años en innovación educativa, tecnología y digitalización.

---

## Núcleo de valor (no negociable)

> _"El dolor real del docente no es generar contenido. Es la diferenciación de evaluación. Eso es lo que le quita 3 horas cada semana."_ — Alfonso Accinelli.

El **corazón del sistema son los criterios de evaluación diferenciados por ciclo**. Esto vive en el **Agente 2 (Verificador Pedagógico)**. Si una decisión técnica o de scope amenaza con diluir esa diferenciación, está mal — corregir antes de avanzar.

---

## Stack tecnológico

```
Frontend:     Next.js + TypeScript
Estilos:      Tailwind CSS
IA:           Anthropic API (claude-sonnet-4-5-20250929)
SDK:          @anthropic-ai/sdk
CNEB:         PDF oficial cargado como `document` block (base64) en Agente 1
Exportación:  jsPDF + docx (fichas descargables) — fallback HTML estilizado
Auth:         Por definir (Supabase o Firebase) — post-MVP
Deploy:       Vercel
```

---

## Estructura del proyecto

```
/
├── app/
│   ├── api/
│   │   └── generate-session/route.ts   # Endpoint MVP: orquesta los 4 agentes
│   ├── page.tsx                         # Pantalla principal (form + cards + ficha)
│   └── layout.tsx
├── components/
│   ├── FormularioSesion.tsx            # Formulario de entrada del docente
│   ├── AgentCards.tsx                  # 4 cards animadas (idle/working/done)
│   ├── SesionUnificada.tsx             # Vista de la sesión generada
│   ├── FichasCiclo.tsx                 # Fichas diferenciadas por ciclo (III, IV, V)
│   ├── Evaluacion.tsx                  # Instrumentos de evaluación por ciclo
│   ├── FichaNEE.tsx                    # Ficha adaptada para NEE (post-MVP)
│   └── ui/                             # Componentes reutilizables (Button, Card, Badge…)
├── lib/
│   ├── claude.ts                       # Wrapper de Claude API (carga el PDF CNEB)
│   ├── agents.ts                       # Orquestación de los 4 agentes secuenciales
│   ├── prompts.ts                      # Los 4 prompts maestros (ver ARCHITECTURE.md)
│   ├── exportPDF.ts                    # Lógica de exportación a PDF
│   └── exportDocx.ts                   # Lógica de exportación a Word
├── types/
│   └── sesion.ts                       # Tipos TypeScript del dominio
├── public/
│   └── cneb-primaria.pdf               # CNEB oficial — referencia del Agente 1
├── CLAUDE.md                           # Este archivo
└── .env.local                          # ANTHROPIC_API_KEY (nunca al repo)
```

---

## Dominio pedagógico — leer con atención

### Ciclos del CNEB (Currículo Nacional de Educación Básica)

| Ciclo | Grados     | Características pedagógicas |
|-------|------------|-----------------------------|
| III   | 1° y 2°   | Pensamiento concreto, oralidad, exploración manipulativa |
| IV    | 3° y 4°   | Representación simbólica, abstracción inicial, trabajo colaborativo |
| V     | 5° y 6°   | Pensamiento crítico, argumentación, resolución de problemas complejos |

### Estructura de una sesión (procesos didácticos MINEDU)

Toda sesión generada debe respetar estos momentos. La duración es decidida por el Agente 3 según la sesión, pero los rangos típicos son orientativos:

1. **Inicio** — motivación, recojo de saberes previos, conflicto cognitivo (~10-20 min)
2. **Desarrollo** — actividad central diferenciada por ciclo (~25-40 min)
3. **Cierre** — reflexión, metacognición, sistematización (~10-15 min)

Cada momento debe incluir **diferenciación explícita por ciclo presente** (III / IV / V), no una actividad única.

### Contextualización rural obligatoria

Cada sesión, ficha e instrumento debe estar contextualizado al entorno rural del docente. El sistema recibe como input el contexto local (zona geográfica, actividades económicas, cultura, flora, fauna) y debe usarlo en ejemplos, situaciones significativas, materiales sugeridos y lenguaje.

Ejemplos válidos de contextualización:
- Matemática: repartir la cosecha de papa, contar animales del corral, medir terrenos con pasos
- Comunicación: escribir sobre la herranza, narrar una leyenda local, describir el río de la comunidad
- Ciencias: el ciclo del agua en la sierra, los cultivos en andenes, la biodiversidad local

---

## Tipos TypeScript principales

```typescript
// src/types/sesion.ts

export interface InputDocente {
  area: AreaCurricular;
  unidad: string;
  competencia: string;
  tema: string;
  contextoRural: string;
  desempenosCiclo3: string;
  desempenosCiclo4: string;
  desempenosCiclo5: string;
  incluirNEE?: boolean;
  tipoNEE?: TipoNEE[];
}

export type AreaCurricular =
  | 'Matemática'
  | 'Comunicación'
  | 'Ciencia y Tecnología'
  | 'Personal Social'
  | 'Arte y Cultura'
  | 'Educación Física';

export type TipoNEE =
  | 'discapacidad_intelectual_leve'
  | 'dificultades_aprendizaje'
  | 'tea'
  | 'discapacidad_visual'
  | 'tdah';

export interface SesionGenerada {
  sesion: {
    titulo: string;
    proposito: string;
    situacion: string;
    inicio: string;
    desarrollo: string;
    cierre: string;
    materiales: string[];
  };
  ficha3: FichaCiclo;
  ficha4: FichaCiclo;
  ficha5: FichaCiclo;
  evaluacion: {
    c3: string[];
    c4: string[];
    c5: string[];
  };
  fichaNEE?: FichaNEE;
}

export interface FichaCiclo {
  proposito: string;
  actividades: string;
  instrucciones: string;
}

export interface FichaNEE {
  tiposAtendidos: TipoNEE[];
  adaptaciones: string;
  actividades: string;
  instrucciones: string;
}
```

---

## Arquitectura multi-agente (los 4 agentes)

YachAI corre sobre **4 agentes secuenciales**. El archivo `lib/prompts.ts` contiene los 4 prompts maestros. Detalle completo en [ARCHITECTURE.md](./ARCHITECTURE.md).

```
INPUT → 🔍 Investigador Curricular  (con CNEB PDF como document block)
      → ✅ Verificador Pedagógico  ⭐ NÚCLEO: criterios diferenciados
      → 👩‍🏫 Diseñador de Sesión    (contextualiza al territorio rural)
      → 📋 Reportero / Generador   (ficha lista para imprimir)
```

Cada agente recibe el output del anterior. Los 4 corren desde una única función orquestadora en `lib/agents.ts`. **Nunca llamar a Claude API directamente desde un componente** — siempre vía `lib/claude.ts`.

### Reglas de oro de los prompts

- **Nunca generar contenido genérico.** Todo debe estar contextualizado al entorno rural recibido.
- **El JSON de respuesta debe ser parseable directamente.** La IA responde solo JSON (Agentes 1-3), sin markdown ni texto adicional. El Agente 4 devuelve Markdown estructurado.
- **Los desempeños y criterios deben diferenciarse por ciclo** — nunca copiar el mismo texto para los 3 ciclos.
- **Los criterios de evaluación deben ser observables** — verbos como "identifica", "representa", "explica", "argumenta"; nunca "comprende" ni "entiende".
- **Regla de los 5 minutos (Agente 2):** si un criterio no se puede observar en aula en menos de 5 minutos, no es un criterio válido — reformularlo.
- **Los materiales deben ser del entorno** — nunca sugerir materiales de laboratorio o tecnología que no estén disponibles en zonas rurales con recursos limitados.
- **Cada criterio cita su desempeño CNEB origen** — para defensa pedagógica del output.

El modelo a usar es siempre `claude-sonnet-4-5-20250929`. No cambiar a otro modelo sin consultar.

---

## Reglas de desarrollo

### Lo que SIEMPRE debes hacer

- Usar TypeScript estricto. Sin `any`.
- Toda llamada a la API de Anthropic pasa por `lib/claude.ts` — nunca llamar directamente desde componentes.
- Manejar errores de red y de parseo JSON con mensajes claros en español para el docente.
- Mostrar estado de carga con mensajes motivadores en español (ej: "Generando tu sesión...").
- Respetar la diferenciación por ciclo en todo output — nunca mezclar los 3 ciclos en un solo bloque.
- Exportar fichas en PDF y Word listos para imprimir — el docente puede no tener internet estable.

### Lo que NUNCA debes hacer

- Llamar a `anthropic.messages.create` desde un componente de React directamente.
- Exponer `ANTHROPIC_API_KEY` en el frontend (usar backend o proxy).
- Generar sesiones sin contextualización rural — es el diferenciador central del producto.
- Usar lenguaje complejo o académico en las fichas del estudiante — especialmente en Ciclo III.
- Asumir que el docente tiene conexión estable — diseñar para conexión intermitente.
- Eliminar la diferenciación por ciclo para simplificar código — es el núcleo del producto.

### Convenciones de código

```typescript
// Nombres en español para el dominio pedagógico
const sesionGenerada: SesionGenerada = ...
const fichasCiclo = [ficha3, ficha4, ficha5]

// Nombres en inglés para infraestructura
const handleSubmit = async () => ...
const isLoading = useState(false)

// Componentes: PascalCase en inglés
// Variables de dominio: camelCase en español
// Constantes de configuración: UPPER_SNAKE_CASE
```

---

## Variables de entorno

```bash
# .env.local — nunca commitear
ANTHROPIC_API_KEY=sk-ant-...

# Si se usa Supabase
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

---

## Contexto de usuario

El usuario principal es un **docente rural peruano** con estas características:

- Puede tener conexión a internet intermitente o lenta (zonas con baja conectividad)
- Usa el producto principalmente en dispositivos móviles o laptops básicas
- No es usuario técnico — la interfaz debe ser simple, en español claro, sin jerga digital
- Necesita outputs listos para imprimir — PDF y Word son prioritarios
- El tiempo es su recurso más escaso — cada clic extra tiene costo real

---

## Roadmap de features

Detalle completo y priorización P0/P1/P2 en [ROADMAP.md](./ROADMAP.md). Resumen:

**P0 (MVP del hackathon):**
1. Generador de sesión multigrado (ciclos III, IV, V) con criterios diferenciados
2. Secuencia didáctica diferenciada por ciclo (inicio / desarrollo / cierre)
3. Contextualización al territorio rural
4. Output imprimible / descargable

**P1 (si da tiempo):** rúbricas con 4 niveles de logro, guía de gestión multigrado, materiales locales sugeridos, citas textuales del CNEB.

**P2 (post-hackathon):** unidad completa con N sesiones, programación curricular anual, banco de sesiones, modo offline, app móvil, ficha NEE, historial, autenticación.

---

## Equipo

Detalle en [TEAM.md](./TEAM.md).

| Persona | Rol |
|---------|-----|
| Gaby Perales | Docente nivel primaria · validador pedagógico continuo · presenta los primeros 45s del pitch |
| Fabricio Ricapa | Desarrollador · backend / orquestación de agentes |
| Sebastian Bimbi | Desarrollador / estratega · pitch deck · maneja el demo en vivo |
| Lucero Vásquez | UX/UI Designer · cards animadas + ficha estilizada |
| **Mentor:** Alfonso Accinelli | Director of Impact and Programs, Asociación UNACEM |

---

## Glosario

| Término | Significado |
|---------|-------------|
| CNEB | Currículo Nacional de Educación Básica (documento rector del MINEDU Perú) |
| MINEDU | Ministerio de Educación del Perú |
| Docente unidocente | Docente que atiende todos los grados en una sola aula |
| Multigrado | Aula con estudiantes de múltiples grados simultáneamente |
| Ciclo III/IV/V | Agrupación de grados según el CNEB (ver tabla de ciclos) |
| NEE | Necesidades Educativas Especiales |
| Situación significativa | Contexto real y motivador que da sentido al aprendizaje (concepto MINEDU) |
| Desempeño | Descripción específica de lo que el estudiante debe lograr en cada grado |
| Estándar de aprendizaje | Descripción del nivel esperado al final de cada ciclo |
| Ficha de aprendizaje | Hoja de trabajo que el estudiante completa durante la sesión |
| Lista de cotejo | Instrumento de evaluación con criterios observables (sí/no) |
