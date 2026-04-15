import { prisma } from "@/lib/db";
import SucursalForm from "@/components/SucursalForm";
import { notFound } from "next/navigation";

export default async function EditarSucursalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sucursalId = parseInt(id);

  if (isNaN(sucursalId)) {
    notFound();
  }

  const [sucursal, ciudades, departamentos] = await Promise.all([
    prisma.sucursal.findUnique({
      where: { id: sucursalId },
    }),
    prisma.ciudad.findMany({
      include: { estado: true },
      orderBy: { nombre: 'asc' }
    }),
    prisma.departamento.findMany({ orderBy: { nombre: 'asc' } })
  ]);

  if (!sucursal) {
    notFound();
  }

  return (
    <div className="animate-fade-in-up">
      <SucursalForm 
        initialData={{
          id: sucursal.id,
          nombre: sucursal.nombre,
          direccion: sucursal.direccion,
          ciudadId: sucursal.ciudadId,
          departamentoId: Number(sucursal.departamentoId),
          codigo_postal: sucursal.codigo_postal
        }}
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
