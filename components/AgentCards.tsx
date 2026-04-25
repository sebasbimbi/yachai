"use client";

import type { AgentStage, StageStatus } from "../types/sesion";

type IconName = "search" | "shield-check" | "pen-ruler" | "file-text";

interface AgentMeta {
  stage: AgentStage;
  icon: IconName;
  title: string;
  subtitle: string;
  workingMessage: string;
}

const AGENTS: AgentMeta[] = [
  {
    stage: "investigador",
    icon: "search",
    title: "Investigador Curricular",
    subtitle: "Consulta el CNEB oficial",
    workingMessage: "Buscando competencias y desempeños…",
  },
  {
    stage: "verificador",
    icon: "shield-check",
    title: "Verificador Pedagógico",
    subtitle: "Criterios observables por ciclo",
    workingMessage: "Construyendo criterios por ciclo…",
  },
  {
    stage: "disenador",
    icon: "pen-ruler",
    title: "Diseñador de Sesión",
    subtitle: "Contextualiza al territorio rural",
    workingMessage: "Diseñando la secuencia didáctica…",
  },
  {
    stage: "reportero",
    icon: "file-text",
    title: "Reportero",
    subtitle: "Compila la ficha imprimible",
    workingMessage: "Compilando la ficha para el aula…",
  },
];

// Neutrales tintados al hue brand (chroma ~0.008 hacia verde).
const NEUTRAL_TITLE_IDLE = "#c5d4cd";
const NEUTRAL_SUBTLE = "#8a9994";
const BRAND_GREEN = "#27F3A9";
const ERROR_TINT = "#fecaca";

function AgentIcon({ name, color }: { name: IconName; color: string }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "shield-check":
      return (
        <svg {...common}>
          <path d="M12 3 4 6v6c0 4.5 3.4 8.5 8 9 4.6-.5 8-4.5 8-9V6l-8-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "pen-ruler":
      return (
        <svg {...common}>
          <path d="m4 20 7-7" />
          <path d="m14 7 3 3" />
          <path d="M16 5 5 16l-1 4 4-1L19 8a2.1 2.1 0 0 0-3-3Z" />
          <path d="M14 16h6" />
          <path d="M14 20h6" />
        </svg>
      );
    case "file-text":
      return (
        <svg {...common}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
          <path d="M14 3v5h5" />
          <path d="M9 13h6" />
          <path d="M9 17h6" />
        </svg>
      );
  }
}

function CheckIcon({ color = BRAND_GREEN }: { color?: string }) {
  return (
    <svg
      width={13}
      height={13}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m4 12 5 5L20 6" />
    </svg>
  );
}

interface Props {
  statuses: Record<AgentStage, StageStatus>;
}

export default function AgentCards({ statuses }: Props) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
      {AGENTS.map((agent, idx) => (
        <Card
          key={agent.stage}
          agent={agent}
          status={statuses[agent.stage]}
          number={idx + 1}
        />
      ))}
    </div>
  );
}

function Card({
  agent,
  status,
  number,
}: {
  agent: AgentMeta;
  status: StageStatus;
  number: number;
}) {
  const isCore = agent.stage === "verificador";
  const styles = stylesFor(status);

  return (
    <div
      className={[
        "relative rounded-2xl p-5 h-full flex flex-col transition-all duration-300",
        status === "working" ? "yachai-working" : "",
      ].join(" ")}
      style={styles.container}
      aria-live="polite"
    >
      {isCore && (
        <span
          className="absolute top-3 right-3 text-[9px] font-semibold px-1.5 py-0.5 rounded uppercase"
          style={{
            background: "rgba(39, 243, 169, 0.10)",
            color: BRAND_GREEN,
            letterSpacing: "0.1em",
            lineHeight: 1.2,
          }}
        >
          Núcleo
        </span>
      )}

      <div className="flex items-start gap-3">
        <div
          className="shrink-0 grid place-items-center w-10 h-10 rounded-lg"
          style={{
            background:
              status === "idle"
                ? "rgba(255,255,255,0.02)"
                : "rgba(39, 243, 169, 0.08)",
            outline:
              status === "idle"
                ? "1px solid #1f2937"
                : "1px solid rgba(39, 243, 169, 0.45)",
            outlineOffset: -1,
            transition: "background 0.3s, outline-color 0.3s",
          }}
        >
          <AgentIcon
            name={agent.icon}
            color={status === "idle" ? NEUTRAL_SUBTLE : BRAND_GREEN}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="text-[10px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: NEUTRAL_SUBTLE }}
          >
            Agente {number}
          </div>
          {/* Reserva 2 líneas de altura para que la fila quede pareja
              aunque solo el título "Verificador Pedagógico" wrappee. */}
          <h3
            className="text-base font-semibold leading-snug mt-0.5"
            style={{
              color: styles.title,
              minHeight: "2.6em",
            }}
          >
            {agent.title}
          </h3>
          <p
            className="text-xs mt-1 leading-snug"
            style={{ color: NEUTRAL_SUBTLE, minHeight: "2.4em" }}
          >
            {agent.subtitle}
          </p>
        </div>
      </div>

      {/* Status row — fuente única de "estado". */}
      <div
        className="mt-4 pt-3 border-t"
        style={{ borderColor: "#1a2520" }}
      >
        {status === "idle" && (
          <p
            className="text-xs font-medium"
            style={{ color: NEUTRAL_SUBTLE }}
          >
            En espera
          </p>
        )}
        {status === "working" && (
          <>
            <p
              className="text-xs font-medium mb-1.5"
              style={{ color: BRAND_GREEN }}
            >
              {agent.workingMessage}
            </p>
            <div
              className="h-1 rounded-full overflow-hidden"
              style={{ background: "rgba(39, 243, 169, 0.12)" }}
            >
              <div className="yachai-progress-bar h-full w-full" />
            </div>
          </>
        )}
        {status === "done" && (
          <p
            className="text-xs font-medium inline-flex items-center gap-1.5"
            style={{ color: BRAND_GREEN }}
          >
            <CheckIcon />
            <span>Completado</span>
          </p>
        )}
        {status === "error" && (
          <p
            className="text-xs font-medium"
            style={{ color: ERROR_TINT }}
          >
            Error, reintenta
          </p>
        )}
      </div>
    </div>
  );
}

interface Styles {
  container: React.CSSProperties;
  title: string;
}

function stylesFor(status: StageStatus): Styles {
  switch (status) {
    case "idle":
      return {
        container: {
          background: "#0a0a0a",
          outline: "1px solid #30463C",
          outlineOffset: -1,
        },
        title: NEUTRAL_TITLE_IDLE,
      };
    case "working":
      return {
        container: {
          background: "#0a0a0a",
          outline: "1px solid #27F3A9",
          outlineOffset: -1,
          boxShadow: "0px 6px 28px 6px rgba(39, 243, 169, 0.18)",
        },
        title: BRAND_GREEN,
      };
    case "done":
      return {
        container: {
          background: "rgba(39, 243, 169, 0.04)",
          outline: "1px solid rgba(39, 243, 169, 0.45)",
          outlineOffset: -1,
        },
        title: "#fff",
      };
    case "error":
      return {
        container: {
          background: "rgba(244, 63, 94, 0.04)",
          outline: "1px solid rgba(244, 63, 94, 0.6)",
          outlineOffset: -1,
        },
        title: ERROR_TINT,
      };
  }
}
