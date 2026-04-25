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
    workingMessage: "Buscando competencias y desempeños por ciclo...",
  },
  {
    stage: "verificador",
    icon: "shield-check",
    title: "Verificador Pedagógico",
    subtitle: "Genera criterios observables y diferenciados",
    workingMessage: "Construyendo criterios observables por ciclo...",
  },
  {
    stage: "disenador",
    icon: "pen-ruler",
    title: "Diseñador de Sesión",
    subtitle: "Contextualiza al territorio rural",
    workingMessage: "Diseñando la secuencia didáctica diferenciada...",
  },
  {
    stage: "reportero",
    icon: "file-text",
    title: "Reportero",
    subtitle: "Compila la ficha imprimible",
    workingMessage: "Compilando la ficha lista para el aula...",
  },
];

function AgentIcon({ name, color }: { name: IconName; color: string }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.6,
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

interface Props {
  statuses: Record<AgentStage, StageStatus>;
}

export default function AgentCards({ statuses }: Props) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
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
        "relative rounded-2xl p-5 transition-all duration-300",
        status === "working" ? "yachai-working" : "",
      ].join(" ")}
      style={styles.container}
      aria-live="polite"
    >
      {isCore && (
        <span
          className="absolute -top-2.5 right-3 text-[10px] uppercase tracking-wide font-semibold px-2 py-0.5 rounded-full"
          style={{
            background: "#27F3A9",
            color: "#000",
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
            color={status === "idle" ? "#9ca3af" : "#27F3A9"}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="flex items-center gap-2 text-[11px] font-semibold mb-0.5 uppercase tracking-wider"
            style={{ color: styles.meta }}
          >
            <span>Agente {number}</span>
            <span className="ml-auto">{statusLabel(status)}</span>
          </div>
          <h3
            className="text-base font-semibold leading-tight"
            style={{ color: styles.title }}
          >
            {agent.title}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "#9ca3af" }}>
            {agent.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-4 min-h-[28px]">
        {status === "idle" && (
          <p className="text-xs" style={{ color: "#9ca3af" }}>
            En espera
          </p>
        )}
        {status === "working" && (
          <>
            <p
              className="text-xs font-medium mb-1.5"
              style={{ color: "#27F3A9" }}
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
            className="text-xs font-medium"
            style={{ color: "#27F3A9" }}
          >
            Listo ✓
          </p>
        )}
        {status === "error" && (
          <p className="text-xs font-medium" style={{ color: "#fecaca" }}>
            Error, reintenta
          </p>
        )}
      </div>
    </div>
  );
}

function statusLabel(status: StageStatus): string {
  switch (status) {
    case "idle":    return "En espera";
    case "working": return "Trabajando";
    case "done":    return "Completado";
    case "error":   return "Error";
  }
}

interface Styles {
  container: React.CSSProperties;
  title: string;
  meta: string;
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
        title: "#cbd5e1",
        meta: "#9ca3af",
      };
    case "working":
      return {
        container: {
          background: "#0a0a0a",
          outline: "1px solid #27F3A9",
          outlineOffset: -1,
          boxShadow: "0px 6px 28px 6px rgba(39, 243, 169, 0.18)",
        },
        title: "#27F3A9",
        meta: "#27F3A9",
      };
    case "done":
      return {
        container: {
          background: "rgba(39, 243, 169, 0.04)",
          outline: "1px solid rgba(39, 243, 169, 0.6)",
          outlineOffset: -1,
        },
        title: "#fff",
        meta: "#27F3A9",
      };
    case "error":
      return {
        container: {
          background: "rgba(244, 63, 94, 0.04)",
          outline: "1px solid rgba(244, 63, 94, 0.6)",
          outlineOffset: -1,
        },
        title: "#fecaca",
        meta: "#fecaca",
      };
  }
}
