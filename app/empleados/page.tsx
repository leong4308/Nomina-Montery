import { prisma } from '../../lib/db';
import EmpleadoTable from '../../components/EmpleadoTable';

export default async function EmpleadosList() {
  const [empleados, departamentos] = await Promise.all([
    prisma.empleado.findMany({
      include: {
        departamento: true,
        puesto: true
      },
      orderBy: { id: 'asc' }
    }),
    prisma.departamento.findMany({
      orderBy: { nombre: 'asc' }
    })
  ]);

  return (
    <div className="animate-fade-in">
      <EmpleadoTable 
        initialEmpleados={empleados.map(e => ({
          ...e,
          salario: e.salario ? Number(e.salario) : null,
          departamento: { id: e.departamento.id, nombre: e.departamento.nombre },
          puesto: { id: e.puesto.id, nombre: e.puesto.nombre },
          tipoContrato: e.tipoContrato
        }))} 
        departamentos={departamentos.map(d => ({ id: d.id, nombre: d.nombre }))} 
      />
    </div>
  );
}
