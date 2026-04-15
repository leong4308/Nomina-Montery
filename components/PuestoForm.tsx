"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Briefcase, DollarSign } from "lucide-react";
import { crearPuesto } from "@/app/actions/estructura";

export default function PuestoForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    try {
      const result = await crearPuesto(formData);
      if (result.success) {
        router.push("/puestos");
        router.refresh();
      } else {
        setError(result.error || "Error");
      }
    } catch (err) {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex items-center space-x-4 pb-4 border-b border-slate-800">
        <Link href="/puestos" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-bold text-white">Nuevo Puesto</h1>
      </div>

      {error && <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-lg">{error}</div>}

      <form action={handleSubmit} className="space-y-6 bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Código del Puesto (ID)</label>
            <input required name="id" type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="EJ. IT_DEV" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Nombre del Puesto</label>
            <input required name="nombre" type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Ej. Desarrollador" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2"><DollarSign size={16}/> Salario Mínimo</label>
              <input required name="salario_min" type="number" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2"><DollarSign size={16}/> Salario Máximo</label>
              <input required name="salario_max" type="number" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2">
            {loading ? "Guardando..." : <><Save size={18} /> Guardar Puesto</>}
          </button>
        </div>
      </form>
    </div>
  );
}
