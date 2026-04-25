/**
 * Orquestación de los 4 agentes de YachAI.
 * Pipeline secuencial: 1 → 2 → 3 → 4.
 *
 * Cada paso emite eventos de progreso vía el callback `onStage`,
 * que la API route convierte en mensajes SSE para el frontend.
 */

import {
  runAgent1Investigador,
  runAgent2Verificador,
  runAgent3Disenador,
  runAgent4Reportero,
} from "./claude";
import type {
  AgentStage,
  CriteriosDiferenciados,
  InputDocente,
  MatrizCurricular,
  SesionDisenada,
  SesionGenerada,
  StageStatus,
} from "../types/sesion";

export type StageEvent =
  | { stage: AgentStage; status: "working" }
  | { stage: AgentStage; status: "done"; data: unknown }
  | { stage: AgentStage; status: "error"; error: string };

const NO_DATA = "(no proporcionado — el Agente 4 debe omitir o usar un placeholder neutro)";

function inputBase(input: InputDocente) {
  const duracion = input.duracionMinutos ?? 90;
  return {
    area: input.area,
    tema: input.tema,
    tipoAula: input.tipoAula,
    ciclos: input.ciclos.join(", "),
    contextoTerritorial: input.contextoTerritorial,
    notasEstudiantes: input.notasEstudiantes || "(no se proporcionaron notas específicas)",
    ugel: input.ugel || NO_DATA,
    institucionEducativa: input.institucionEducativa || NO_DATA,
    docente: input.docente || NO_DATA,
    numeroSesion: input.numeroSesion || NO_DATA,
    semana: input.semana || NO_DATA,
    unidad: input.unidad || NO_DATA,
    duracionMinutos: String(duracion),
    lugar: input.lugar || NO_DATA,
    fecha: input.fecha || NO_DATA,
  };
}

export async function generarSesion(
  input: InputDocente,
  onStage: (event: StageEvent) => void,
): Promise<SesionGenerada> {
  const base = inputBase(input);

  const matriz = await runStage<MatrizCurricular>("investigador", onStage, () =>
    runAgent1Investigador(base),
  );

  const criterios = await runStage<CriteriosDiferenciados>("verificador", onStage, () =>
    runAgent2Verificador(base, JSON.stringify(matriz)),
  );

  const sesion = await runStage<SesionDisenada>("disenador", onStage, () =>
    runAgent3Disenador(base, JSON.stringify(matriz), JSON.stringify(criterios)),
  );

  const ficha = await runStage<string>("reportero", onStage, () =>
    runAgent4Reportero(
      base,
      JSON.stringify(matriz),
      JSON.stringify(criterios),
      JSON.stringify(sesion),
    ),
  );

  return { matriz, criterios, sesion, ficha };
}

async function runStage<T>(
  stage: AgentStage,
  onStage: (event: StageEvent) => void,
  fn: () => Promise<T>,
): Promise<T> {
  emit(onStage, { stage, status: "working" });
  try {
    const data = await fn();
    emit(onStage, { stage, status: "done", data });
    return data;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido";
    emit(onStage, { stage, status: "error", error: message });
    throw err;
  }
}

function emit(
  onStage: (event: StageEvent) => void,
  event: StageEvent,
) {
  // Pequeña pausa para que el frontend pueda renderizar la transición
  // visual entre estados (idle → working → done) sin que se vea como un flash.
  void event;
  onStage(event);
}

export const _stageOrder: { stage: AgentStage; label: string; status: StageStatus }[] = [
  { stage: "investigador", label: "Investigador Curricular", status: "idle" },
  { stage: "verificador", label: "Verificador Pedagógico", status: "idle" },
  { stage: "disenador", label: "Diseñador de Sesión", status: "idle" },
  { stage: "reportero", label: "Reportero", status: "idle" },
];
