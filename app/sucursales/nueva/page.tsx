import { prisma } from "@/lib/db";
import NuevaSucursalForm from "@/components/NuevaSucursalForm";

export default async function NuevaSucursalPage() {
  const ciudades = await prisma.ciudad.findMany({
    include: { estado: true },
    orderBy: { nombre: 'asc' }
  });

  return (
    <div className="animate-fade-in-up">
      <NuevaSucursalForm ciudades={ciudades.map(c => ({
        id: c.id,
        nombre: `${c.nombre} (${c.estado.nombre})`
      }))} />
    </div>
  );
}
