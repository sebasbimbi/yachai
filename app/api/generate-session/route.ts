import { NextRequest } from "next/server";
import { generarSesion } from "../../../lib/agents";
import { isMockMode } from "../../../lib/claude";
import type {
  AreaCurricular,
  Ciclo,
  InputDocente,
  SSEEvent,
  TipoAula,
} from "../../../types/sesion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_AREAS: AreaCurricular[] = [
  "Matemática",
  "Comunicación",
  "Ciencia y Tecnología",
  "Personal Social",
  "Arte y Cultura",
  "Educación Física",
];
const VALID_CICLOS: Ciclo[] = ["III", "IV", "V"];
const VALID_TIPOS: TipoAula[] = ["unidocente", "multigrado", "monogrado"];

function parseInput(raw: unknown): InputDocente | { error: string } {
  if (!raw || typeof raw !== "object") {
    return { error: "Body inválido." };
  }
  const r = raw as Record<string, unknown>;

  const area = r.area as AreaCurricular;
  const tema = (r.tema as string)?.trim();
  const tipoAula = r.tipoAula as TipoAula;
  const ciclos = Array.isArray(r.ciclos) ? (r.ciclos as Ciclo[]) : [];
  const contextoTerritorial = (r.contextoTerritorial as string)?.trim();
  const notasEstudiantes = ((r.notasEstudiantes as string) ?? "").trim();

  if (!VALID_AREAS.includes(area)) return { error: "Área curricular inválida." };
  if (!tema) return { error: "El tema no puede estar vacío." };
  if (!VALID_TIPOS.includes(tipoAula)) return { error: "Tipo de aula inválido." };
  if (ciclos.length === 0 || ciclos.some((c) => !VALID_CICLOS.includes(c))) {
    return { error: "Selecciona al menos un ciclo válido (III, IV o V)." };
  }
  if (!contextoTerritorial) return { error: "El contexto territorial no puede estar vacío." };

  return {
    area,
    tema,
    tipoAula,
    ciclos: ciclos.filter((c, i, arr) => arr.indexOf(c) === i),
    contextoTerritorial,
    notasEstudiantes,
  };
}

function sseEncode(event: SSEEvent): string {
  return `data: ${JSON.stringify(event)}\n\n`;
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = parseInput(body);
  if ("error" in parsed) {
    return new Response(JSON.stringify({ error: parsed.error }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const input = parsed;
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: SSEEvent) => {
        controller.enqueue(encoder.encode(sseEncode(event)));
      };

      // Header informativo: avisa al frontend si está corriendo en modo mock.
      send({
        type: "stage",
        stage: "investigador",
        status: "idle",
        data: { mockMode: isMockMode() },
      });

      try {
        const result = await generarSesion(input, (event) => {
          if (event.status === "working") {
            send({ type: "stage", stage: event.stage, status: "working" });
          } else if (event.status === "done") {
            send({ type: "stage", stage: event.stage, status: "done", data: event.data });
          } else if (event.status === "error") {
            send({
              type: "stage",
              stage: event.stage,
              status: "error",
              error: event.error,
            });
          }
        });
        send({ type: "complete", result });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Error desconocido";
        send({ type: "error", message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
