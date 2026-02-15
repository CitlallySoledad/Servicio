"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarRange,
  CheckCircle2,
  Clock4,
  FileBadge2,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function DashboardPage() {
  const { user, loading, signOutUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, router, user]);

  const progress = { horas: 120, total: 500, mesesTranscurridos: 2 };
  const porcentaje = Math.min(
    100,
    Math.round((progress.horas / progress.total) * 100)
  );

  const checklist = [
    { label: "70% créditos", done: true },
    { label: "Curso de inducción", done: true },
    { label: "Carta de aceptación", done: false },
    { label: "Bitácora de horas continua", done: false },
    { label: "Anexo XXII · bimestral", done: false },
  ];

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f7fb] text-[#0c356a]">
        Cargando...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7fb] px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0c356a]">
              Dashboard · Servicio Social
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[#0c356a]">
              Hola, {user.email}
            </h1>
            <p className="text-sm text-slate-700">
              Gestiona tus horas (480-500), anexos oficiales y evaluaciones con tu supervisor.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={signOutUser}
              className="flex items-center gap-2 rounded-xl bg-[#1f62c4] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#194f9f]"
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </div>
        </header>

        <main className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <section className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0c356a]">
                  <Clock4 className="h-4 w-4" />
                  Avance de horas
                </div>
                <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0c356a]">
                  6-24 meses · continuo
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-4xl font-semibold text-[#0c356a]">
                    {progress.horas} / {progress.total} h
                  </p>
                  <p className="text-sm text-slate-700">10 créditos · 1 crédito = 50 horas</p>
                </div>
                <div className="text-sm text-slate-700">
                  Meses transcurridos:{" "}
                  <span className="font-semibold text-[#0c356a]">
                    {progress.mesesTranscurridos}
                  </span>
                </div>
              </div>
              <div className="mt-4 h-3 w-full rounded-full bg-slate-100">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-[#1f62c4] to-[#0c356a]"
                  style={{ width: `${porcentaje}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-600">
                El sistema valida continuidad y alerta si el periodo supera 24 meses o se
                interrumpe el registro.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0c356a]">
                  <ShieldCheck className="h-4 w-4" />
                  Checklist de requisitos
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {checklist.map((item) => (
                    <li key={item.label} className="flex items-center gap-2">
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          item.done ? "text-[#1f62c4]" : "text-slate-400"
                        }`}
                      />
                      <span className={item.done ? "text-[#0c356a]" : ""}>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0c356a]">
                  <FileBadge2 className="h-4 w-4" />
                  Anexos y cartas
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>Anexo XXII · Reporte bimestral (sube PDF y registra firma).</li>
                  <li>Anexo XXIII · Evaluación cualitativa.</li>
                  <li>Anexo XXIV · Autoevaluación.</li>
                  <li>Anexo XXV · Evaluación de actividades.</li>
                  <li>Carta de aceptación y terminación (storage).</li>
                </ul>
                <p className="mt-2 text-xs text-slate-600">
                  Próximo paso: habilitar generación de PDFs con datos de bitácora y firmas.
                </p>
              </div>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0c356a]">
                <CalendarRange className="h-4 w-4" />
                Próximos pasos
              </div>
              <ol className="mt-3 space-y-2 text-sm text-slate-700">
                <li>1) Registrar horario semanal y supervisor inmediato.</li>
                <li>2) Capturar primeras horas y validar continuidad.</li>
                <li>3) Subir carta de aceptación y primer Anexo XXII.</li>
                <li>4) Configurar alertas de plazos y bimestres.</li>
              </ol>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
