import { prisma } from '../../../lib/db';
import NuevoEmpleadoForm from '../../../components/NuevoEmpleadoForm';

export default async function NuevoEmpleado() {
  const [departamentos, puestos, sucursales] = await Promise.all([
    prisma.departamento.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.puesto.findMany({ orderBy: { nombre: 'asc' } }),
    prisma.sucursal.findMany({ orderBy: { nombre: 'asc' } })
  ]);

  return (
    <NuevoEmpleadoForm 
      // SOLUCIÓN: Casteamos d.id utilizando Number() porque Prisma lee el tipo en la BD como un objeto Decimal.
      // Next.js prohíbe pasar objetos instanciados (como Decimal) desde Server Components hacia
      // Client Components para evitar fallos de serialización silenciosos en la red.
      departamentos={departamentos.map(d => ({ id: Number(d.id), nombre: d.nombre }))}
      puestos={puestos.map(p => ({ id: p.id, nombre: p.nombre }))}
      sucursales={sucursales.map(s => ({ id: Number(s.id), nombre: s.nombre }))}
    />
  );
}
