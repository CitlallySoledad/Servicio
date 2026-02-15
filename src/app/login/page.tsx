"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Check, Clock3, FileCheck2, LogIn } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user && !loading) {
      router.replace("/dashboard");
    }
  }, [loading, router, user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const result = await signIn(email, password);
      if (!result.success) {
        if (result.code === "auth/invalid-credential") {
          setError("Credenciales incorrectas. Verifica correo y contraseña.");
        } else {
          setError("No pudimos iniciar sesión. Intenta de nuevo.");
        }
        return;
      }
      router.replace("/dashboard");
    } catch (err) {
      setError("No pudimos iniciar sesión. Intenta de nuevo.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const requisitos = [
    "70% de créditos cursados",
    "Asistencia a curso de inducción",
    "Asignación con supervisor inmediato",
    "Disponibilidad continua 480-500 horas (6-24 meses)",
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] px-6 py-12 text-slate-900">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-md">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0c356a]">
            <LogIn className="h-4 w-4 text-[#1f62c4]" />
            Acceso · Prestador de Servicio Social
          </div>
          <h1 className="mt-4 text-3xl font-semibold text-slate-900">
            Inicia sesión para gestionar tu Servicio Social
          </h1>
          <p className="mt-2 text-sm text-slate-700">
            Registra horas, sube anexos oficiales y sigue tu avance hacia las 480-500 horas
            requeridas. El sistema valida continuidad y plazos (6-24 meses) conforme a
            lineamientos TecNM.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="text-sm text-slate-700">Correo institucional</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none ring-[#1f62c4]/30 focus:border-[#1f62c4] focus:ring-2"
                placeholder="tu.correo@instituto.edu.mx"
              />
            </div>
            <div>
              <label className="text-sm text-slate-700">Contraseña</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none ring-[#1f62c4]/30 focus:border-[#1f62c4] focus:ring-2"
                placeholder="********"
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1f62c4] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#194f9f] disabled:opacity-50"
            >
              {submitting ? "Ingresando..." : "Ingresar"}
            </button>
            <p className="text-xs text-slate-600">
              El acceso está restringido a estudiantes y supervisores autorizados. Solicita tu
              cuenta en el departamento de Gestión Tecnológica y Vinculación.
            </p>
          </form>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Clock3 className="h-4 w-4 text-[#1f62c4]" />
              Requisitos para avanzar
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {requisitos.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#1f62c4]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FileCheck2 className="h-4 w-4 text-[#1f62c4]" />
              Documentos oficiales
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1f62c4]" /> Carta de aceptación
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1f62c4]" /> Carta de terminación
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1f62c4]" /> Anexos XXII al XXV
              </li>
            </ul>
            <p className="mt-3 text-xs text-slate-600">
              Podrás cargarlos en PDF y generar reportes bimestrales desde tu dashboard.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Check className="h-4 w-4 text-[#1f62c4]" />
              Cumplimiento continuo
            </div>
            <p className="mt-3 text-sm text-slate-700">
              El sistema vigila continuidad de horas, periodos entre 6 y 24 meses y alertas de
              plazos. Los supervisores pueden validar avances.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
