/**
 * Wrapper de Claude API para YachAI.
 *
 * Soporta dos modos:
 *   - REAL: usa @anthropic-ai/sdk con la API key.
 *   - MOCK: devuelve fixtures pre-generadas, sin red. Se activa
 *           automáticamente si no hay ANTHROPIC_API_KEY o si
 *           YACHAI_MOCK_MODE=true.
 *
 * Las llamadas reales pueden adjuntar el CNEB Primaria como
 * `document` block (PDF base64) si existe en public/cneb-primaria.pdf.
 */

import Anthropic from "@anthropic-ai/sdk";
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  AGENT_1_INVESTIGADOR,
  AGENT_2_VERIFICADOR,
  AGENT_3_DISENADOR_SESION,
  AGENT_4_REPORTERO,
} from "./prompts";
import {
  MOCK_CRITERIOS,
  MOCK_FICHA_MD,
  MOCK_MATRIZ,
  MOCK_SESION,
} from "./mockData";

const MODEL_ID = "claude-sonnet-4-5-20250929";
const MAX_TOKENS = 4096;
const MOCK_DELAY_MS = 1200; // Latencia simulada para que el demo se vea "vivo".

let cachedCnebBase64: string | null | undefined;
let cachedClient: Anthropic | null = null;

export function isMockMode(): boolean {
  if (process.env.YACHAI_MOCK_MODE === "true") return true;
  if (process.env.YACHAI_MOCK_MODE === "false") return false;
  return !process.env.ANTHROPIC_API_KEY;
}

function getClient(): Anthropic {
  if (cachedClient) return cachedClient;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY no está definida. Activa modo mock o configura la key.");
  }
  cachedClient = new Anthropic({ apiKey });
  return cachedClient;
}

async function loadCnebBase64(): Promise<string | null> {
  if (cachedCnebBase64 !== undefined) return cachedCnebBase64;
  try {
    const pdfPath = path.join(process.cwd(), "public", "cneb-primaria.pdf");
    const buffer = await fs.readFile(pdfPath);
    cachedCnebBase64 = buffer.toString("base64");
    return cachedCnebBase64;
  } catch {
    cachedCnebBase64 = null;
    return null;
  }
}

function fillTemplate(template: string, variables: Record<string, string>): string {
  return Object.entries(variables).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, value),
    template,
  );
}

function stripCodeFences(text: string): string {
  // Remueve cercas tipo ```json ... ``` o ```markdown ... ``` que Claude a veces antepone.
  return text
    .replace(/^\s*```(?:json|markdown|md)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
}

function parseJsonStrict<T>(text: string): T {
  const cleaned = stripCodeFences(text);
  try {
    return JSON.parse(cleaned) as T;
  } catch (err) {
    // Reintento permisivo: extraer el primer { ... } del texto.
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as T;
    }
    throw new Error(`No se pudo parsear JSON del agente: ${(err as Error).message}`);
  }
}

interface CallAgentOptions {
  prompt: string;
  variables: Record<string, string>;
  includeCneb?: boolean;
}

async function callAgentRaw({ prompt, variables, includeCneb = false }: CallAgentOptions): Promise<string> {
  const client = getClient();
  const finalPrompt = fillTemplate(prompt, variables);

  type ContentBlock =
    | { type: "text"; text: string }
    | {
        type: "document";
        source: { type: "base64"; media_type: "application/pdf"; data: string };
      };
  const content: ContentBlock[] = [];

  if (includeCneb) {
    const cneb = await loadCnebBase64();
    if (cneb) {
      content.push({
        type: "document",
        source: { type: "base64", media_type: "application/pdf", data: cneb },
      });
    }
  }
  content.push({ type: "text", text: finalPrompt });

  const response = await client.messages.create({
    model: MODEL_ID,
    max_tokens: MAX_TOKENS,
    messages: [{ role: "user", content: content as Anthropic.MessageParam["content"] }],
  });

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Respuesta del agente sin contenido de texto.");
  }
  return textBlock.text;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface SesionInputBase extends Record<string, string> {
  area: string;
  tema: string;
  tipoAula: string;
  ciclos: string;
  contextoTerritorial: string;
  notasEstudiantes: string;
  ugel: string;
  institucionEducativa: string;
  docente: string;
  numeroSesion: string;
  semana: string;
  unidad: string;
  duracionMinutos: string;
  lugar: string;
  fecha: string;
}

export async function runAgent1Investigador(input: SesionInputBase) {
  if (isMockMode()) {
    await sleep(MOCK_DELAY_MS);
    return MOCK_MATRIZ;
  }
  const text = await callAgentRaw({
    prompt: AGENT_1_INVESTIGADOR,
    variables: input,
    includeCneb: true,
  });
  return parseJsonStrict<typeof MOCK_MATRIZ>(text);
}

export async function runAgent2Verificador(
  input: SesionInputBase,
  matriz_curricular_json: string,
) {
  if (isMockMode()) {
    await sleep(MOCK_DELAY_MS);
    return MOCK_CRITERIOS;
  }
  const text = await callAgentRaw({
    prompt: AGENT_2_VERIFICADOR,
    variables: { ...input, matriz_curricular_json },
  });
  return parseJsonStrict<typeof MOCK_CRITERIOS>(text);
}

export async function runAgent3Disenador(
  input: SesionInputBase,
  matriz_curricular: string,
  criterios_de_evaluacion: string,
) {
  if (isMockMode()) {
    await sleep(MOCK_DELAY_MS);
    return MOCK_SESION;
  }
  const text = await callAgentRaw({
    prompt: AGENT_3_DISENADOR_SESION,
    variables: {
      ...input,
      matriz_curricular,
      criterios_de_evaluacion,
    },
  });
  return parseJsonStrict<typeof MOCK_SESION>(text);
}

export async function runAgent4Reportero(
  input: SesionInputBase,
  matriz_curricular: string,
  criterios_de_evaluacion: string,
  diseno_sesion: string,
) {
  if (isMockMode()) {
    await sleep(MOCK_DELAY_MS);
    return MOCK_FICHA_MD;
  }
  const text = await callAgentRaw({
    prompt: AGENT_4_REPORTERO,
    variables: {
      ...input,
      matriz_curricular,
      criterios_de_evaluacion,
      diseno_sesion,
    },
  });
  return stripCodeFences(text);
}
