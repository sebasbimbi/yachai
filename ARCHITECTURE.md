# Arquitectura

YachAI corre sobre **4 agentes secuenciales** que colaboran en un pipeline lineal. Cada agente tiene una función no-colapsable — esto es lo que justifica la arquitectura multi-agente frente al reto tech del hackathon (research/validación STEM con IA).

## Pipeline

```
┌─────────────┐
│  INPUT      │  área, tema, ciclos, contexto, notas estudiantes
│  DEL DOCENTE│
└──────┬──────┘
       │
       ▼
┌──────────────────────────┐
│ 🔍 AGENTE 1              │   + CNEB Primaria PDF como document block
│ Investigador Curricular  │
└──────┬───────────────────┘
       │ matriz curricular (JSON)
       ▼
┌──────────────────────────┐
│ ✅ AGENTE 2              │   ⭐ NÚCLEO DEL SISTEMA
│ Verificador Pedagógico   │
└──────┬───────────────────┘
       │ criterios de evaluación diferenciados por ciclo (JSON)
       ▼
┌──────────────────────────┐
│ 👩‍🏫 AGENTE 3              │
│ Diseñador de Sesión      │
└──────┬───────────────────┘
       │ sesión contextualizada (JSON)
       ▼
┌──────────────────────────┐
│ 📋 AGENTE 4              │
│ Reportero / Generador    │
└──────┬───────────────────┘
       │ Markdown estructurado
       ▼
┌─────────────┐
│  FICHA      │  imprimible, lista para llevar al aula
│  FINAL      │
└─────────────┘
```

---

## Agentes

### 🔍 Agente 1 — Investigador Curricular

**Tarea:** consultar el CNEB Primaria oficial (PDF adjunto como `document` block) y extraer la matriz curricular que aplica al input del docente.

**Input:** área, tema, tipo de aula, ciclos presentes, contexto.

**Output JSON:**
```json
{
  "matriz_curricular": [
    {
      "ciclo": "III",
      "competencias": [
        {
          "nombre": "Nombre exacto del CNEB",
          "descripcion": "Cita textual",
          "capacidades": ["..."],
          "desempenos_por_grado": { "1ro": ["..."], "2do": ["..."] }
        }
      ],
      "estandar_de_aprendizaje": "Cita textual"
    }
  ],
  "fuente": "CNEB Primaria, MINEDU, página(s) X"
}
```

**Regla:** siempre cita textualmente el CNEB. Si el tema cruza varias competencias, listar todas.

> Prompt completo: ver `chat-context.md` líneas 1756-1802.

---

### ✅ Agente 2 — Verificador Pedagógico ⭐

**Es el corazón del sistema.** Alfonso Accinelli (UNACEM) validó: el dolor real del docente no es generar contenido, es la **diferenciación de evaluación**. Aquí vive ese valor.

**Tarea:** traducir los desempeños abstractos del CNEB en **criterios de evaluación observables y diferenciados por ciclo**.

**Input:** matriz curricular (Agente 1) + tema + ciclos + tipo de aula.

**Output JSON:**
```json
{
  "criterios_diferenciados": [
    {
      "ciclo": "III",
      "criterios": [
        {
          "criterio": "Texto observable y específico",
          "desempeño_cneb_origen": "Cita textual del desempeño",
          "evidencia_de_logro": "Qué hace/dice/produce el estudiante",
          "niveles_de_logro": {
            "inicio": "...",
            "proceso": "...",
            "logrado": "...",
            "destacado": "..."
          },
          "instrumento_sugerido": "Lista de cotejo / rúbrica / portafolio"
        }
      ]
    }
  ],
  "progresion_pedagogica": {
    "del_III_al_IV": "Cómo avanza la complejidad",
    "del_IV_al_V": "Cómo avanza la complejidad"
  },
  "alertas_para_el_docente": ["..."]
}
```

**Regla de oro:** si un criterio no se puede observar en aula en menos de 5 minutos, no es un criterio válido. Reformularlo.

**Requisitos estrictos por criterio:**
1. **Observable** (nada de "comprende profundamente").
2. **Diferenciado por ciclo** (mismo tema NO se evalúa igual en III que en IV que en V).
3. **Accionable** (el docente sabe exactamente qué buscar).
4. **Con 4 niveles de logro** (inicio / proceso / logrado / destacado).
5. **Alineado a desempeños CNEB** (cita el desempeño origen).

> Prompt completo (versión core post-Alfonso): ver `chat-context.md` líneas 2616-2683.

---

### 👩‍🏫 Agente 3 — Diseñador de Sesión

**Tarea:** diseñar UNA sesión de aprendizaje contextualizada al territorio, con secuencia didáctica diferenciada por ciclo en cada momento (inicio / desarrollo / cierre) y estrategias explícitas de gestión multigrado.

**Input:** matriz curricular + criterios validados + contexto territorial + tipo de aula + ciclos presentes + notas sobre estudiantes.

**Output JSON:** propósito de aprendizaje por ciclo, secuencia didáctica con diferenciación por ciclo en inicio/desarrollo/cierre, actividades vivenciales, gestión multigrado (qué hace cada ciclo en cada momento, dónde está el docente), materiales locales.

**Reglas críticas:**
- Las actividades vivenciales DEBEN usar el contexto rural real (no urbano genérico).
- Las estrategias multigrado DEBEN ser ejecutables por UN docente atendiendo los 3 ciclos al mismo tiempo.
- Materiales: priorizar lo que existe en zona rural.

> El prompt tiene 2 modos en el código: `MODO SESIÓN` (MVP, P0) y `MODO UNIDAD` (post-hackathon). Ver `chat-context.md` líneas 1860-1972.

---

### 📋 Agente 4 — Reportero / Generador de Ficha

**Tarea:** compilar todo en una ficha de sesión lista para imprimir, en formato oficial MINEDU.

**Input:** outputs de los 3 agentes anteriores + datos del docente / IE.

**Output:** Markdown estructurado con secciones:

1. Datos generales
2. Situación significativa (si aplica)
3. Propósito de aprendizaje (por ciclo)
4. Competencias, capacidades y desempeños (tabla por ciclo, citando CNEB)
5. Criterios de evaluación (por ciclo, observables)
6. Secuencia didáctica (inicio / desarrollo / cierre)
7. Materiales y recursos (priorizando recursos locales)
8. Rúbrica de evaluación diferenciada (3 rúbricas, una por ciclo)
9. Guía de gestión multigrado (tabla momento × ciclo)
10. Producto final

> Prompt completo: ver `chat-context.md` líneas 1979-2040.

---

## Stack técnico

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js + Tailwind CSS |
| Backend | Next.js API routes |
| IA | `@anthropic-ai/sdk` con Claude Sonnet 4.5+ |
| Doc curricular | CNEB Primaria PDF cargado como `document` block (base64) |
| Deploy | Vercel |

### Estructura de carpetas planeada

```
yachai/
├── app/
│   ├── api/
│   │   └── generate-session/route.ts    ← endpoint MVP
│   ├── page.tsx                          ← pantalla principal
│   └── layout.tsx
├── components/
│   ├── InputForm.tsx                     ← form de 5 campos
│   ├── AgentCards.tsx                    ← 4 cards animadas (idle/working/done)
│   └── SessionView.tsx                   ← render de la ficha final
├── lib/
│   ├── agents.ts                         ← orquestación (4 llamadas secuenciales)
│   ├── prompts.ts                        ← los 4 prompts maestros
│   └── claude.ts                         ← wrapper de Claude API
└── public/
    └── cneb-primaria.pdf                 ← documento de referencia para Agente 1
```

---

## Wrapper de Claude API (`lib/claude.ts`)

Esquema (referencia, ver `chat-context.md` líneas 2046-2095 para detalle):

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const cnebPdfBase64 = /* leer /public/cneb-primaria.pdf una sola vez */;

export async function callAgent(
  prompt: string,
  variables: Record<string, string>,
  includeCneb: boolean = false
) {
  let finalPrompt = prompt;
  for (const [key, value] of Object.entries(variables)) {
    finalPrompt = finalPrompt.replace(`{${key}}`, value);
  }

  const content: any[] = [];
  if (includeCneb) {
    content.push({
      type: "document",
      source: { type: "base64", media_type: "application/pdf", data: cnebPdfBase64 },
    });
  }
  content.push({ type: "text", text: finalPrompt });

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 4096,
    messages: [{ role: "user", content }],
  });

  return response.content.find((b: any) => b.type === "text")?.text ?? "";
}
```

## Orquestación (`lib/agents.ts`)

```ts
export async function generarSesion(input: SessionInput) {
  const matriz   = await callAgent(AGENT_1_INVESTIGADOR, input, /*includeCneb*/ true);
  const criterios = await callAgent(AGENT_2_VERIFICADOR, { ...input, matriz_curricular_json: matriz });
  const sesion   = await callAgent(AGENT_3_DISENADOR_SESION, { ...input, matriz, criterios });
  const ficha    = await callAgent(AGENT_4_REPORTERO, { ...input, matriz, criterios, sesion });
  return { matriz, criterios, sesion, ficha };
}
```

---

## UI: las 4 cards animadas

Cada agente se representa con una card horizontal con 3 estados visuales:

| Estado | Visual |
|--------|--------|
| `idle` | Gris, opaco |
| `working` | Amarillo pulsante |
| `done` | Verde con check ✓ |

Idealmente con **streaming de texto** dentro de cada card mientras trabaja — hace que el demo se vea "vivo". Sin esto, los jueces asumen que es un solo prompt disfrazado y se pierde el criterio 4 (uso estratégico de IA) y la mención honorífica del reto tech.

---

## Plan B (demo failure)

Pre-cargar en JSON el output perfecto del caso real de Gaby. Si la API falla en vivo, botón secreto que muestra el resultado pre-grabado. Lo dice quien narra: _"Como están viendo el flow, ahora les muestro el resultado precargado del mismo caso."_ — sin disculpas.

---

## Referencias completas

Los prompts maestros versión completa (con todos los placeholders y reglas) viven en `chat-context.md`:

- Agente 1: líneas 1756-1802
- Agente 2 (versión inicial): líneas 1810-1855
- **Agente 2 (versión core post-Alfonso, usar esta): líneas 2616-2683**
- Agente 3 modo SESIÓN: líneas 1913-1972
- Agente 3 modo UNIDAD (post-hackathon): líneas 1864-1910
- Agente 4: líneas 1979-2040
