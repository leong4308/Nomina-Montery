import { prisma } from "@/lib/db";
import DepartamentosGrid from "@/components/DepartamentosGrid";

export default async function DepartamentosPage() {
  const departamentos = await prisma.departamento.findMany({
    include: {
      sucursales: true,
      _count: {
        select: { empleados: true }
      }
    },
    orderBy: { nombre: 'asc' }
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white">Departamentos</h1>
        <p className="text-slate-400 mt-1">Gestión de áreas de la Refaccionaria Monterrey</p>
      </div>

      <DepartamentosGrid initialDepartamentos={departamentos.map(d => ({
        ...d,
        id: Number(d.id),
        sucursales: d.sucursales.map(s => ({ nombre: s.nombre }))
      }))} />
    </div>
  );
}
