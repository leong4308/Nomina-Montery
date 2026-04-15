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
          id: e.id,
          nombre: e.nombre,
          apellidos: `${e.apaterno} ${e.amaterno}`.trim(),
          activo: true, // Asumir verdadero si el campo no existe
          departamento: { id: Number(e.departamento.id), nombre: e.departamento.nombre },
          puesto: { id: e.puesto.id, nombre: e.puesto.nombre },
          tipoContrato: null
        }))} 
        departamentos={departamentos.map(d => ({ id: Number(d.id), nombre: d.nombre }))} 
      />
    </div>
  );
}
