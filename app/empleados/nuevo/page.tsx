import { prisma } from '../../../lib/db';
import NuevoEmpleadoForm from '../../../components/NuevoEmpleadoForm';

export default async function NuevoEmpleado() {
  const [departamentos, puestos, sucursales, empleados] = await Promise.all([
    prisma.departamento.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.puesto.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.sucursal.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.empleado.findMany({ select: { id: true, nombre: true, apaterno: true }, orderBy: { nombre: 'asc' } })
  ]);

  return (
    <NuevoEmpleadoForm 
      departamentos={departamentos.map(d => ({ id: Number(d.id), nombre: d.nombre }))}
      puestos={puestos.map(p => ({ id: p.id, nombre: p.nombre }))}
      sucursales={sucursales.map(s => ({ id: Number(s.id), nombre: s.nombre }))}
      empleados={empleados}
    />
  );
}
