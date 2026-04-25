export type AreaCurricular =
  | "Matemática"
  | "Comunicación"
  | "Ciencia y Tecnología"
  | "Personal Social"
  | "Arte y Cultura"
  | "Educación Física";

export type Ciclo = "III" | "IV" | "V";

export type TipoAula = "unidocente" | "multigrado" | "monogrado";

export type TipoNEE =
  | "discapacidad_intelectual_leve"
  | "dificultades_aprendizaje"
  | "tea"
  | "discapacidad_visual"
  | "tdah";

export interface InputDocente {
  area: AreaCurricular;
  tema: string;
  tipoAula: TipoAula;
  ciclos: Ciclo[];
  contextoTerritorial: string;
  notasEstudiantes: string;
  incluirNEE?: boolean;
  tipoNEE?: TipoNEE[];
  // Datos institucionales (opcionales — alimentan el encabezado y el footer
  // de la ficha oficial MINEDU que produce el Agente 4).
  ugel?: string;
  institucionEducativa?: string;
  docente?: string;
  numeroSesion?: string;
  semana?: string;
  unidad?: string;
  duracionMinutos?: number;
  lugar?: string;
  fecha?: string;
}

export interface NivelesDeLogro {
  inicio: string;
  proceso: string;
  logrado: string;
  destacado: string;
}

export interface CriterioEvaluacion {
  criterio: string;
  desempeno_cneb_origen: string;
  evidencia_de_logro: string;
  niveles_de_logro: NivelesDeLogro;
  instrumento_sugerido: string;
}

export interface CriteriosPorCiclo {
  ciclo: Ciclo;
  criterios: CriterioEvaluacion[];
}

export interface MatrizCurricular {
  matriz_curricular: Array<{
    ciclo: Ciclo;
    competencias: Array<{
      nombre: string;
      descripcion: string;
      capacidades: string[];
      desempenos_por_grado: Record<string, string[]>;
    }>;
    estandar_de_aprendizaje: string;
  }>;
  fuente: string;
}

export interface CriteriosDiferenciados {
  criterios_diferenciados: CriteriosPorCiclo[];
  progresion_pedagogica: {
    del_III_al_IV: string;
    del_IV_al_V: string;
  };
  alertas_para_el_docente: string[];
}

export interface DiferenciacionPorCiclo {
  ciclo: Ciclo;
  actividad: string;
  andamiaje: string;
}

export interface MomentoSesion {
  duracion_minutos: number;
  procesos_didacticos: string[];
  actividad_general: string;
  diferenciacion_por_ciclo: DiferenciacionPorCiclo[];
}

export interface SesionDisenada {
  sesion: {
    titulo: string;
    duracion: string;
    proposito_de_aprendizaje_por_ciclo: Array<{ ciclo: Ciclo; proposito: string }>;
    secuencia_didactica: {
      inicio: MomentoSesion;
      desarrollo: MomentoSesion;
      cierre: MomentoSesion;
    };
    actividades_vivenciales: string[];
    gestion_multigrado: Array<{
      momento: string;
      ciclo_III: string;
      ciclo_IV: string;
      ciclo_V: string;
      rol_docente: string;
    }>;
    materiales_locales: string[];
  };
}

export interface SesionGenerada {
  matriz: MatrizCurricular;
  criterios: CriteriosDiferenciados;
  sesion: SesionDisenada;
  ficha: string; // Markdown del Agente 4
}

export type AgentStage = "investigador" | "verificador" | "disenador" | "reportero";

export type StageStatus = "idle" | "working" | "done" | "error";

export interface SSEStageEvent {
  type: "stage";
  stage: AgentStage;
  status: StageStatus;
  data?: unknown;
  error?: string;
}

export interface SSECompleteEvent {
  type: "complete";
  result: SesionGenerada;
}

export interface SSEErrorEvent {
  type: "error";
  message: string;
}

export type SSEEvent = SSEStageEvent | SSECompleteEvent | SSEErrorEvent;
