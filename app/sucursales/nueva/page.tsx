import { prisma } from "@/lib/db";
import NuevaSucursalForm from "@/components/NuevaSucursalForm";

export default async function NuevaSucursalPage() {
  const [ciudades, departamentos] = await Promise.all([
    prisma.ciudad.findMany({
      include: { estado: true },
      orderBy: { nombre: 'asc' }
    }),
    prisma.departamento.findMany({ orderBy: { nombre: 'asc' } })
  ]);

  return (
    <div className="animate-fade-in-up">
      <NuevaSucursalForm 
        ciudades={ciudades.map(c => ({
          id: c.id,
          nombre: `${c.nombre} (${c.estado.nombre})`
        }))} 
        departamentos={departamentos.map(d => ({
          id: Number(d.id),
          nombre: d.nombre
        }))}
      />
    </div>
  );
}
