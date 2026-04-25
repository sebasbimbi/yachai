"use client";

import { useState } from "react";
import type {
  AreaCurricular,
  Ciclo,
  InputDocente,
  TipoAula,
} from "../types/sesion";

const AREAS: AreaCurricular[] = [
  "Matemática",
  "Comunicación",
  "Ciencia y Tecnología",
  "Personal Social",
  "Arte y Cultura",
  "Educación Física",
];
const CICLOS: { value: Ciclo; label: string; grados: string }[] = [
  { value: "III", label: "Ciclo III", grados: "1° y 2°" },
  { value: "IV", label: "Ciclo IV", grados: "3° y 4°" },
  { value: "V",  label: "Ciclo V",  grados: "5° y 6°" },
];

const DEMO_PRESET: InputDocente = {
  area: "Ciencia y Tecnología",
  tema: "El ciclo del agua en nuestra comunidad",
  tipoAula: "unidocente",
  ciclos: ["III", "IV", "V"],
  contextoTerritorial:
    "Comunidad rural ganadera de la sierra de Cajamarca, ~3,200 msnm. Cría de vacunos y ovinos, cultivo de papa y cebada. Río cercano y manantiales estacionales.",
  notasEstudiantes:
    "Juan (1°): buena observación, le cuesta escribir. María (3°): le gusta dibujar, tímida al hablar. Luis (6°): pregunta mucho, llega cansado por trabajo en chacra.",
};

interface Props {
  loading: boolean;
  onGenerate: (input: InputDocente) => void;
}

export default function FormularioSesion({ loading, onGenerate }: Props) {
  const [area, setArea] = useState<AreaCurricular>(DEMO_PRESET.area);
  const [tema, setTema] = useState(DEMO_PRESET.tema);
  const [tipoAula, setTipoAula] = useState<TipoAula>(DEMO_PRESET.tipoAula);
  const [ciclos, setCiclos] = useState<Ciclo[]>(DEMO_PRESET.ciclos);
  const [contextoTerritorial, setContexto] = useState(DEMO_PRESET.contextoTerritorial);
  const [notasEstudiantes, setNotas] = useState(DEMO_PRESET.notasEstudiantes);

  const toggleCiclo = (c: Ciclo) =>
    setCiclos((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c].sort(),
    );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (ciclos.length === 0) return;
    onGenerate({
      area,
      tema: tema.trim(),
      tipoAula,
      ciclos,
      contextoTerritorial: contextoTerritorial.trim(),
      notasEstudiantes: notasEstudiantes.trim(),
    });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl p-6 md:p-8 space-y-6"
      style={{
        background: "#0a0a0a",
        outline: "1px solid #30463C",
        outlineOffset: -1,
      }}
    >
      <div className="grid md:grid-cols-2 gap-5">
        <Field
          label="Área curricular"
          required
          hint="Define la competencia y los procesos didácticos del CNEB."
        >
          <select
            value={area}
            onChange={(e) => setArea(e.target.value as AreaCurricular)}
            className="yachai-input"
            disabled={loading}
            required
          >
            {AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </Field>

        <Field
          label="Tipo de aula"
          required
          hint="Determina cuántos grados conviven y cómo se gestiona la rotación."
        >
          <select
            value={tipoAula}
            onChange={(e) => setTipoAula(e.target.value as TipoAula)}
            className="yachai-input"
            disabled={loading}
            required
          >
            <option value="unidocente">Unidocente (1 docente, 6 grados)</option>
            <option value="multigrado">Multigrado (2-3 grados)</option>
            <option value="monogrado">Monogrado (1 grado)</option>
          </select>
        </Field>
      </div>

      <Field
        label="Tema de la sesión"
        required
        hint="Frase corta. La IA la conecta con la competencia del área."
      >
        <input
          type="text"
          value={tema}
          onChange={(e) => setTema(e.target.value)}
          placeholder="Ej: el ciclo del agua en nuestra comunidad"
          className="yachai-input"
          required
          disabled={loading}
        />
      </Field>

      <Field
        label="Ciclos presentes en el aula"
        required
        hint={ciclos.length === 0 ? "Selecciona al menos uno" : undefined}
      >
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Ciclos del CNEB presentes en el aula"
        >
          {CICLOS.map((c) => {
            const selected = ciclos.includes(c.value);
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => toggleCiclo(c.value)}
                disabled={loading}
                aria-pressed={selected}
                className={[
                  "rounded-xl text-sm font-medium transition-all duration-200",
                  "px-4 py-3 min-h-[44px]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-brand-surface",
                  loading && "opacity-50 cursor-not-allowed",
                ].filter(Boolean).join(" ")}
                style={
                  selected
                    ? {
                        background: "rgba(39, 243, 169, 0.1)",
                        outline: "1px solid #27F3A9",
                        outlineOffset: -1,
                        color: "#27F3A9",
                      }
                    : {
                        background: "transparent",
                        outline: "1px solid #30463C",
                        outlineOffset: -1,
                        color: "#cbd5e1",
                      }
                }
              >
                {c.label}{" "}
                <span style={{ opacity: 0.75 }}>· {c.grados}</span>
              </button>
            );
          })}
        </div>
      </Field>

      <Field
        label="Contexto territorial"
        required
        hint="Geografía, actividades económicas, flora/fauna, cultura local."
      >
        <textarea
          value={contextoTerritorial}
          onChange={(e) => setContexto(e.target.value)}
          rows={3}
          placeholder="Comunidad rural ganadera de la sierra, ~3,200 msnm. Cría de vacunos, cultivo de papa..."
          className="yachai-input resize-none"
          required
          disabled={loading}
        />
      </Field>

      <Field
        label="Notas sobre los estudiantes"
        hint="Opcional. Perfiles cortos ayudan a personalizar el andamiaje por estudiante."
      >
        <textarea
          value={notasEstudiantes}
          onChange={(e) => setNotas(e.target.value)}
          rows={3}
          placeholder="Juan (1°): buena observación, le cuesta escribir. María (3°): tímida al hablar."
          className="yachai-input resize-none"
          disabled={loading}
        />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="text-xs" style={{ color: "#9ca3af" }}>
          <span aria-hidden="true" style={{ color: "#27F3A9" }}>*</span> obligatorios. 4 agentes procesan
          tus datos contra el CNEB oficial del MINEDU.
        </p>
        <button
          type="submit"
          disabled={loading || ciclos.length === 0}
          className="yachai-cta"
          aria-disabled={loading || ciclos.length === 0}
          title={
            ciclos.length === 0
              ? "Selecciona al menos un ciclo presente en el aula"
              : undefined
          }
        >
          <span>{loading ? "Generando sesión…" : "Generar sesión"}</span>
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-1.5 gap-3">
        <span className="text-sm font-medium" style={{ color: "#fff" }}>
          {label}
          {required && (
            <span aria-hidden="true" style={{ color: "#27F3A9", marginLeft: 4 }}>
              *
            </span>
          )}
        </span>
        {hint && (
          <span className="text-xs text-right" style={{ color: "#9ca3af" }}>
            {hint}
          </span>
        )}
      </div>
      {children}
    </label>
  );
}
