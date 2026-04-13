import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Edit, User, Mail, Building2, Briefcase, Calendar, Fingerprint, IdCard } from "lucide-react";

export default async function EmpleadoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const employee = await prisma.empleado.findUnique({
    where: { id: parseInt(id) },
    include: {
      departamento: {
        include: { sucursal: { include: { ciudad: { include: { estado: true } } } } }
      },
      puesto: true
    }
  });

  if (!employee) notFound();

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div className="flex items-center gap-4">
          <Link href="/empleados" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">{employee.nombre} {employee.apellidos}</h1>
            <p className="text-slate-400">Expediente de Empleado #{employee.id}</p>
          </div>
        </div>
        <Link 
          href={`/empleados/${employee.id}/editar`}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-medium"
        >
          <Edit size={18} /> Editar Datos
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Columna Izquierda: Info Laboral */}
        <div className="md:col-span-2 space-y-8">
          <section className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Briefcase size={20} className="text-blue-400" /> Información Laboral
            </h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Puesto</p>
                <p className="text-white font-medium text-lg">{employee.puesto.nombre}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Salario Diario Base</p>
                <p className="text-emerald-400 font-bold text-lg">${Number(employee.puesto.salarioBase).toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Departamento</p>
                <p className="text-white font-medium">{employee.departamento.nombre}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Fecha de Ingreso</p>
                <p className="text-white font-medium">{employee.fechaIngreso.toLocaleDateString('es-MX', { dateStyle: 'long' })}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Tipo de Contrato</p>
                <p className="text-blue-400 font-bold">{employee.tipoContrato || 'Planta / General'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Sueldo Asignado</p>
                <p className="text-emerald-400 font-bold">
                  {employee.salario ? `$${Number(employee.salario).toLocaleString()}` : 'Base del Puesto'}
                </p>
              </div>
            </div>
          </section>

          <section className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Building2 size={20} className="text-purple-400" /> Ubicación y Sucursal
            </h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Sucursal</p>
                <p className="text-white font-medium">{employee.departamento.sucursal.nombre}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Dirección</p>
                <p className="text-white font-medium">{employee.departamento.sucursal.direccion}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Ciudad/Estado</p>
                <p className="text-white font-medium">
                  {employee.departamento.sucursal.ciudad.nombre}, {employee.departamento.sucursal.ciudad.estado.nombre}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Columna Derecha: Identificadores Fiscales */}
        <div className="space-y-8">
          <section className="bg-slate-900 border border-blue-500/20 p-6 rounded-2xl shadow-xl shadow-blue-500/5">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <IdCard size={20} className="text-emerald-400" /> Identificadores
            </h2>
            <div className="space-y-6">
              <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-500 uppercase font-black mb-1">RFC</p>
                <p className="text-white font-mono text-lg">{employee.rfc || 'No registrado'}</p>
              </div>
              <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-500 uppercase font-black mb-1">CURP</p>
                <p className="text-white font-mono">{employee.curp || 'No registrado'}</p>
              </div>
              <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-500 uppercase font-black mb-1">Número Seguro Social (NSS)</p>
                <p className="text-white font-mono">{employee.nss || 'No registrado'}</p>
              </div>
            </div>
          </section>

          <div className={`p-4 rounded-xl text-center border font-bold ${employee.activo ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
            ESTADO: {employee.activo ? 'ACTIVO' : 'INACTIVO'}
          </div>
        </div>
      </div>
    </div>
  );
}
