"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import FormularioSesion from "../components/FormularioSesion";
import AgentCards from "../components/AgentCards";
import SesionUnificada from "../components/SesionUnificada";
import type {
  AgentStage,
  InputDocente,
  SSEEvent,
  SesionGenerada,
  StageStatus,
} from "../types/sesion";

const ShaderEffect = dynamic(() => import("../components/ShaderEffect"), {
  ssr: false,
});

const INITIAL_STATUS: Record<AgentStage, StageStatus> = {
  investigador: "idle",
  verificador: "idle",
  disenador: "idle",
  reportero: "idle",
};

function ElapsedTimer({ startedAt }: { startedAt: number | null }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (startedAt == null) {
      setElapsed(0);
      return;
    }
    let raf = 0;
    const tick = () => {
      setElapsed(Date.now() - startedAt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [startedAt]);
  return (
    <span className="text-sm tabular-nums text-brand-green font-medium">
      {(elapsed / 1000).toFixed(1)}s
    </span>
  );
}

export default function HomePage() {
  const [statuses, setStatuses] = useState<Record<AgentStage, StageStatus>>(INITIAL_STATUS);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SesionGenerada | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mockMode, setMockMode] = useState<boolean | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const fichaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (result && fichaRef.current) {
      fichaRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  async function generate(input: InputDocente) {
    setLoading(true);
    setResult(null);
    setErrorMsg(null);
    setStatuses(INITIAL_STATUS);
    setStartedAt(Date.now());

    try {
      const res = await fetch("/api/generate-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: "Error desconocido" }));
        throw new Error(body.error || `Error ${res.status}`);
      }
      if (!res.body) {
        throw new Error("La respuesta del servidor vino vacía.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const messages = buffer.split("\n\n");
        buffer = messages.pop() ?? "";

        for (const raw of messages) {
          const line = raw.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload) continue;
          try {
            const event = JSON.parse(payload) as SSEEvent;
            handleEvent(event);
          } catch {
            // ignore malformed chunk
          }
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error desconocido";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleEvent(event: SSEEvent) {
    if (event.type === "stage") {
      if (
        event.status === "idle" &&
        event.data &&
        typeof event.data === "object" &&
        "mockMode" in event.data
      ) {
        setMockMode(Boolean((event.data as { mockMode: boolean }).mockMode));
        return;
      }
      setStatuses((prev) => ({ ...prev, [event.stage]: event.status }));
    } else if (event.type === "complete") {
      setResult(event.result);
    } else if (event.type === "error") {
      setErrorMsg(event.message);
    }
  }

  const totalDoneAgents = Object.values(statuses).filter((s) => s === "done").length;

  return (
    <>
      <div className="shader-bg no-print" aria-hidden="true">
        <ShaderEffect />
      </div>
      <div
        className={[
          "shader-veil no-print",
          result ? "shader-veil--reading" : "",
        ].join(" ")}
        aria-hidden="true"
      />

      <main className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-10">
      <Header mockMode={mockMode} />

      <section className="no-print">
        <FormularioSesion loading={loading} onGenerate={generate} />
      </section>

      {(loading || totalDoneAgents > 0 || errorMsg) && (
        <section className="space-y-3 no-print">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-semibold text-white">
              Pipeline de agentes
            </h2>
            {loading && <ElapsedTimer startedAt={startedAt} />}
          </div>
          <AgentCards statuses={statuses} />

          {errorMsg && (
            <div
              role="alert"
              aria-live="assertive"
              className="rounded-xl p-4 text-sm"
              style={{
                background: "rgba(244, 63, 94, 0.08)",
                outline: "1px solid rgba(244, 63, 94, 0.4)",
                outlineOffset: -1,
                color: "#fecaca",
              }}
            >
              <strong>Error: </strong>{errorMsg}
              <div className="mt-1 text-xs opacity-90">
                Reintenta. Si persiste, usa el caso pre-cargado del formulario.
              </div>
            </div>
          )}
        </section>
      )}

      {result && (
        <section ref={fichaRef} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 no-print">
            <h2 className="text-lg font-semibold text-white">
              Ficha de sesión
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setStatuses(INITIAL_STATUS);
                  setStartedAt(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="yachai-btn-secondary"
              >
                Editar y generar otra
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="yachai-btn-secondary"
                style={{
                  background: "rgba(39, 243, 169, 0.06)",
                  outline: "1px solid rgba(39, 243, 169, 0.5)",
                  color: "#27F3A9",
                }}
              >
                Imprimir o guardar PDF
              </button>
            </div>
          </div>
          <SesionUnificada ficha={result.ficha} />
        </section>
      )}

      <Footer />
      </main>
    </>
  );
}

function Header({ mockMode }: { mockMode: boolean | null }) {
  return (
    <header className="space-y-4 no-print">
      <div className="flex items-center gap-4">
        <div>
          <h1
            className="yachai-wordmark"
            style={{
              lineHeight: 1,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              fontFamily:
                "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
              color: "#27F3A9",
            }}
          >
            YachAI
          </h1>
          <p className="text-sm mt-1" style={{ color: "#9ca3af" }}>
            Sesiones diferenciadas por ciclo, contextualizadas al aula rural.
          </p>
        </div>

        {mockMode === true && (
          <span
            className="ml-auto text-[11px] uppercase tracking-wide font-semibold px-2.5 py-1 rounded-full"
            style={{
              color: "#cbd5e1",
              background: "transparent",
              outline: "1px solid #30463C",
              outlineOffset: -1,
            }}
          >
            modo demo
          </span>
        )}
        {mockMode === false && (
          <span
            className="ml-auto text-[11px] uppercase tracking-wide font-semibold px-2.5 py-1 rounded-full"
            style={{
              color: "#27F3A9",
              background: "rgba(39, 243, 169, 0.06)",
              outline: "1px solid rgba(39, 243, 169, 0.5)",
              outlineOffset: -1,
            }}
          >
            modo real
          </span>
        )}
      </div>

      <p
        className="max-w-3xl leading-relaxed"
        style={{ color: "#cbd5e1", fontSize: "0.95rem" }}
      >
        El docente unidocente del Perú rural enseña hasta{" "}
        <span className="text-white font-semibold">13 estudiantes</span> de los 6
        grados de primaria en una sola aula. El MINEDU le exige{" "}
        <span className="text-white font-semibold">
          14 sesiones diferenciadas por semana
        </span>{" "}
        (una por grado y por área), lo que hoy le toma{" "}
        <span className="text-white font-semibold">5 a 6 horas diarias</span>{" "}
        después de clase. YachAI lo hace en menos de{" "}
        <span style={{ color: "#27F3A9" }} className="font-semibold">
          1 minuto por sesión
        </span>
        .
      </p>
    </header>
  );
}

function Footer() {
  return (
    <footer
      className="border-t pt-6 text-xs no-print"
      style={{ borderColor: "#1f2937", color: "#9ca3af" }}
    >
      <p>
        Validación pedagógica:{" "}
        <strong className="text-white font-medium">Alfonso Accinelli</strong>,
        Director of Impact and Programs, Asociación UNACEM.
      </p>
      <p className="mt-1">
        Validación estratégica:{" "}
        <strong className="text-white font-medium">Geraldine García</strong>,
        co-founder Aidea · MIT Visiting Fellow · MPP, U. Chicago.
      </p>
      <p className="mt-2" style={{ color: "#6b7280" }}>
        Construido para el EdHack / Aidea Education. Stack: Next.js + Tailwind +
        Anthropic Claude. Documento curricular: CNEB Primaria, MINEDU.
      </p>
    </footer>
  );
}
