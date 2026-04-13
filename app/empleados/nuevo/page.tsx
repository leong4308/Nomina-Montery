import { prisma } from '../../../lib/db';
import NuevoEmpleadoForm from '../../../components/NuevoEmpleadoForm';

export default async function NuevoEmpleado() {
  const [departamentos, puestos] = await Promise.all([
    prisma.departamento.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.puesto.findMany({ orderBy: { nombre: 'asc' } })
  ]);

  return (
    <NuevoEmpleadoForm 
      departamentos={departamentos.map(d => ({ id: d.id, nombre: d.nombre }))}
      puestos={puestos.map(p => ({ id: p.id, nombre: p.nombre }))}
    />
  );
}
