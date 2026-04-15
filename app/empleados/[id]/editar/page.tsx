import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import NuevoEmpleadoForm from "@/components/NuevoEmpleadoForm";

export default async function EditarEmpleadoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [employee, departamentos, puestos, sucursales, empleados] = await Promise.all([
    prisma.empleado.findUnique({ where: { id: parseInt(id) } }),
    prisma.departamento.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.puesto.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.sucursal.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.empleado.findMany({ select: { id: true, nombre: true, apaterno: true }, orderBy: { nombre: 'asc' } })
  ]);

  if (!employee) notFound();

  return (
    <div className="animate-fade-in">
      <NuevoEmpleadoForm 
        departamentos={departamentos.map(d => ({ id: Number(d.id), nombre: d.nombre }))}
        puestos={puestos.map(p => ({ id: p.id, nombre: p.nombre }))}
        sucursales={sucursales.map(s => ({ id: Number(s.id), nombre: s.nombre }))}
        empleados={empleados}
        initialData={{
          id: employee.id,
          nombre: employee.nombre,
          apaterno: employee.apaterno,
          amaterno: employee.amaterno,
          fechaIngreso: employee.fechaIngreso,
          departamentoId: Number(employee.departamentoId),
          puestoId: employee.puestoId,
          sucursalId: Number(employee.sucursalId),
          gerenteId: employee.gerenteId,
          salario: employee.salario ? Number(employee.salario) : null,
          telefono: employee.telefono ? employee.telefono.toString() : null
        }}
      />
    </div>
  );
}
