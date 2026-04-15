import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Iniciando carga de datos oficiales de Monterrey...');

  // Limpieza
  await prisma.empleado.deleteMany();
  await prisma.sucursal.deleteMany();
  await prisma.ciudad.deleteMany();
  await prisma.estado.deleteMany();
  await prisma.departamento.deleteMany();
  await prisma.puesto.deleteMany();

  // 1. Estados
  const estadosData = [
    { id: 1, nombre: 'Chiapas' },
    { id: 2, nombre: 'Campeche' },
    { id: 3, nombre: 'Quintana Roo' },
    { id: 4, nombre: 'Tabasco' },
    { id: 5, nombre: 'Oaxaca' },
    { id: 6, nombre: 'Veracruz' },
    { id: 7, nombre: 'Yucatán' },
    { id: 8, nombre: 'Puebla' },
    { id: 9, nombre: 'Coahuila' },
  ];

  for (const e of estadosData) {
    await prisma.estado.create({ data: e });
  }

  // 2. Ciudades (Al menos una por estado principal)
  const ciudadesData = [
    { id: 1, nombre: 'Tuxtla Gutiérrez', estadoId: 1 },
    { id: 2, nombre: 'Campeche', estadoId: 2 },
    { id: 3, nombre: 'Cancún', estadoId: 3 },
    { id: 4, nombre: 'Villahermosa', estadoId: 4 },
    { id: 5, nombre: 'Oaxaca de Juárez', estadoId: 5 },
    { id: 6, nombre: 'Veracruz', estadoId: 6 },
    { id: 7, nombre: 'Mérida', estadoId: 7 },
    { id: 8, nombre: 'Puebla', estadoId: 8 },
    { id: 9, nombre: 'Torreón', estadoId: 9 }, // Matriz
  ];

  for (const c of ciudadesData) {
    await prisma.ciudad.create({ data: c });
  }

  // 3. Departamentos
  const departamentosData = [
    { id: 10, nombre: 'Ventas' },
    { id: 20, nombre: 'Recursos Humanos' }, // Dpto 20 es el del reporte de antigüedad
    { id: 30, nombre: 'Almacén' },
    { id: 40, nombre: 'Logística' },
    { id: 50, nombre: 'Sistemas' },
  ];

  for (const d of departamentosData) {
    await prisma.departamento.create({ data: d });
  }

  // 4. Puestos
  const puestosData = [
    { id: 'GER_GEN', nombre: 'Gerente General', salario_min: 40000, salario_max: 60000 },
    { id: 'IT_PROG', nombre: 'Programador de Sistemas', salario_min: 15000, salario_max: 30000 },
    { id: 'ALM_ENC', nombre: 'Encargado de Almacén', salario_min: 8000, salario_max: 15000 },
    { id: 'VEN_TRANS', nombre: 'Vendedor de Transporte', salario_min: 5000, salario_max: 12000 }, // Termina en TRAN
    { id: 'AUX_ADM', nombre: 'Auxiliar Administrativo', salario_min: 6000, salario_max: 10000 },
  ];

  for (const p of puestosData) {
    await prisma.puesto.create({ data: p });
  }

  // 5. Sucursales (Representativas según PDF)
  const sucursalesData = [
    { id: 1, nombre: 'Matriz Torreón', ciudadId: 9, direccion: 'Av. Juárez 100', departamentoId: 20 },
    { id: 2, nombre: 'Tuxtla 9a', ciudadId: 1, direccion: '9a Sur Poniente', departamentoId: 10 },
    { id: 3, nombre: 'Cancún Talleres', ciudadId: 3, direccion: 'Av. Talleres 50', departamentoId: 10 },
    { id: 4, nombre: 'Veracruz Centro', ciudadId: 6, direccion: 'Av. Independencia', departamentoId: 30 },
    { id: 5, nombre: 'Villahermosa Tamulté', ciudadId: 4, direccion: 'Ignacio Méndez', departamentoId: 40 },
  ];

  for (const s of sucursalesData) {
    await prisma.sucursal.create({ data: s });
  }

  // 6. Empleados Iniciales (Para probar reportes)
  const gerente = await prisma.empleado.create({
    data: {
      id: 101,
      nombre: 'Gabriel',
      apaterno: 'Mendoza',
      amaterno: 'Luna',
      puestoId: 'GER_GEN',
      departamentoId: 20,
      sucursalId: 1,
      fechaIngreso: new Date('2015-01-01'),
      salario: 55000,
      telefono: 8110002233n
    }
  });

  await prisma.empleado.createMany({
    data: [
      {
        id: 201,
        nombre: 'Juan',
        apaterno: 'Pérez',
        amaterno: 'Sosa',
        puestoId: 'IT_PROG',
        departamentoId: 20,
        sucursalId: 1,
        fechaIngreso: new Date('2023-10-01'), // ~28 semanas hoy apróx
        salario: 18000,
        gerenteId: gerente.id,
        telefono: 8114445566n
      },
      {
        id: 202,
        nombre: 'María',
        apaterno: 'González',
        amaterno: 'Ruiz',
        puestoId: 'AUX_ADM',
        departamentoId: 20,
        sucursalId: 1,
        fechaIngreso: new Date('2022-05-15'),
        salario: 7500,
        gerenteId: gerente.id,
        telefono: 8117778899n
      },
      {
        id: 301,
        nombre: 'Pedro',
        apaterno: 'Díaz',
        amaterno: 'Cruz',
        puestoId: 'VEN_TRANS', // Termina en TRAN (excluir de reporte 4)
        departamentoId: 10,
        sucursalId: 2,
        fechaIngreso: new Date('2024-01-10'),
        salario: 11000,
        gerenteId: 101,
        telefono: 9611234567n
      }
    ]
  });

  console.log('Carga finalizada con éxito.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
