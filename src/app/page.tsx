import Link from "next/link";

const procesos = [
  {
    title: "Inducción obligatoria",
    description:
      "Registro de asistencia, requisitos y asignación de programa antes de iniciar.",
  },
  {
    title: "Seguimiento de horas",
    description:
      "Bitácora continua de 480-500 horas, validación de supervisor y alertas de plazos (6-24 meses).",
  },
  {
    title: "Evaluaciones y anexos",
    description:
      "Carga de anexos XXII-XXV, cartas de aceptación y terminación en formato PDF.",
  },
];

const requisitos = [
  "70% de créditos cursados.",
  "Asistencia al curso de inducción.",
  "Asignación con supervisor inmediato y programa autorizado.",
  "Disponibilidad para completar 480-500 horas en 6-24 meses.",
];

const documentos = [
  "Carta de aceptación.",
  "Carta de terminación.",
  "Anexo XXII: Reporte bimestral.",
  "Anexo XXIII: Evaluación cualitativa del prestador.",
  "Anexo XXIV: Autoevaluación cualitativa.",
  "Anexo XXV: Evaluación de actividades por el prestador.",
];

const preguntas = [
  {
    q: "¿Qué es el Servicio Social?",
    a: "Trabajo temporal y obligatorio en beneficio de la sociedad, supervisado por la institución, para cumplir créditos del plan de estudios.",
  },
  {
    q: "¿Cuál es el objetivo?",
    a: "Fortalecer la formación integral y el compromiso social aplicando competencias profesionales en escenarios reales.",
  },
  {
    q: "¿Cuál es la duración?",
    a: "Periodo continuo entre 6 y 24 meses, equivalente a 480-500 horas (10 créditos).",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <header className="border-b border-[#0c356a]/15 bg-[#0c356a] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-100/80">
              TecNM · Gestión Tecnológica y Vinculación
            </p>
            <h1 className="text-2xl font-bold leading-tight">
              Servicio Social · Portal Institucional
            </h1>
            <p className="text-sm text-blue-100">
              Información oficial, requisitos y seguimiento para prestadores y supervisores.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#0c356a] shadow-sm transition hover:bg-blue-50"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-blue-100/60 bg-blue-50/40 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/80 hover:bg-white/10"
            >
              Ir al dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10">
        <section className="grid gap-6 lg:grid-cols-[1.3fr,0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1f62c4]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0c356a]">
              Información general
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#0c356a]">
              Gestión Tecnológica y Vinculación · Servicio Social
            </h2>
            <p className="mt-3 text-sm text-slate-700">
              Consulta los lineamientos oficiales, registra tu avance de horas y comparte
              evidencias. El portal mantiene trazabilidad con anexos y validación de
              supervisores.
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0c356a]">
                  Alcance
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  480-500 horas continuas · 6-24 meses · 10 créditos.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0c356a]">
                  Supervisión
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  Seguimiento con supervisor inmediato y reportes bimestrales.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#1f62c4]/15 bg-gradient-to-b from-white to-blue-50 p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0c356a]">
              Accesos rápidos
            </p>
            <ul className="mt-3 space-y-3 text-sm text-slate-800">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1f62c4]" />
                Bitácora y seguimiento de horas.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1f62c4]" />
                Anexos XXII-XXV y cartas en PDF.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1f62c4]" />
                Validación de supervisor y estados de avance.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1f62c4]" />
                Alertas de plazos y continuidad.
              </li>
            </ul>
            <div className="mt-6 rounded-xl border border-[#1f62c4]/20 bg-white px-4 py-3 text-xs text-slate-700">
              Recuerda que el curso de inducción es requisito previo para asignarte a un
              programa.
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {procesos.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-[#0c356a]">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{item.description}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-[#0c356a]">Requisitos</h3>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0c356a]">
                Apartado 11.3
              </span>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {requisitos.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#1f62c4]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-[#0c356a]">Documentos oficiales</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {documentos.map((doc) => (
                <li key={doc} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#1f62c4]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-[#0c356a]">Preguntas esenciales</h3>
            <div className="mt-4 space-y-4">
              {preguntas.map((item) => (
                <div key={item.q} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-[#0c356a]">{item.q}</p>
                  <p className="mt-2 text-sm text-slate-700">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#1f62c4]/20 bg-gradient-to-b from-white to-blue-50 p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-[#0c356a]">
              ¿Listo para iniciar?
            </h3>
            <p className="mt-2 text-sm text-slate-700">
              Ingresa con tu correo institucional y la contraseña asignada por el
              departamento para registrar tu avance y cargar anexos.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/login"
                className="rounded-xl bg-[#1f62c4] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#194f9f]"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/dashboard"
                className="rounded-xl border border-[#1f62c4]/40 bg-white px-4 py-3 text-sm font-semibold text-[#0c356a] transition hover:border-[#1f62c4]"
              >
                Ver dashboard
              </Link>
            </div>
            <div className="mt-6 rounded-xl border border-[#1f62c4]/20 bg-white px-4 py-3 text-xs text-slate-700">
              Si no cuentas con acceso, solicita tu alta en Gestión Tecnológica y Vinculación.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
