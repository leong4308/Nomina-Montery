import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import NuevoEmpleadoForm from "@/components/NuevoEmpleadoForm";

export default async function EditarEmpleadoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [employee, departamentos, puestos] = await Promise.all([
    prisma.empleado.findUnique({ where: { id: parseInt(id) } }),
    prisma.departamento.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.puesto.findMany({ orderBy: { nombre: 'asc' } })
  ]);

  if (!employee) notFound();

  return (
    <div className="animate-fade-in">
      <NuevoEmpleadoForm 
        departamentos={departamentos.map(d => ({ id: d.id, nombre: d.nombre }))}
        puestos={puestos.map(p => ({ id: p.id, nombre: p.nombre }))}
        initialData={{
          ...employee,
          salario: employee.salario ? Number(employee.salario) : null
        }}
      />
    </div>
  );
}
