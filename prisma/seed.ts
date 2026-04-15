import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import * as dotenv from 'dotenv'

dotenv.config()

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Iniciando siembra (seeding)...')

  // Limpiar base de datos
  await // prisma.nomina.deleteMany()
  await prisma.empleado.deleteMany()
  await prisma.puesto.deleteMany()
  await prisma.departamento.deleteMany()
  await prisma.sucursal.deleteMany()
  await prisma.ciudad.deleteMany()
  await prisma.estado.deleteMany()

  // Estados
  const nl = await prisma.estado.create({ data: { nombre: 'Nuevo León' } })
  const coa = await prisma.estado.create({ data: { nombre: 'Coahuila' } })

  // Ciudades
  const mty = await prisma.ciudad.create({ data: { nombre: 'Monterrey', estadoId: nl.id } })
  const sp = await prisma.ciudad.create({ data: { nombre: 'San Pedro', estadoId: nl.id } })
  const sal = await prisma.ciudad.create({ data: { nombre: 'Saltillo', estadoId: coa.id } })

  // Sucursales
  const sucCentro = await prisma.sucursal.create({ 
    data: { nombre: 'Sucursal Centro', ciudadId: mty.id, direccion: 'Av. Constitución 123' } 
  })
  const sucValle = await prisma.sucursal.create({ 
    data: { nombre: 'Sucursal Valle', ciudadId: sp.id, direccion: 'Vasconcelos 456' } 
  })

  // Departamentos
  const ventas = await prisma.departamento.create({ data: { nombre: 'Ventas', sucursalId: sucCentro.id } })
  const almacen = await prisma.departamento.create({ data: { nombre: 'Almacén', sucursalId: sucCentro.id } })
  const admin = await prisma.departamento.create({ data: { nombre: 'Administración', sucursalId: sucValle.id } })

  // Puestos
  const gerente = await prisma.puesto.create({ data: { nombre: 'Gerente', salarioBase: 45000 } })
  const vendedor = await prisma.puesto.create({ data: { nombre: 'Vendedor', salarioBase: 15000 } })
  const almacenista = await prisma.puesto.create({ data: { nombre: 'Almacenista', salarioBase: 12000 } })

  // Empleados
  await prisma.empleado.createMany({
    data: [
      { 
        nombre: 'Carlos', 
        apellidos: 'García', 
        departamentoId: ventas.id, 
        puestoId: gerente.id, 
        fechaIngreso: new Date('2020-05-10'),
        rfc: 'CARG800510XX1',
        curp: 'CARG800510HNLGRS01',
        nss: '12345678901'
      },
      { 
        nombre: 'Ana', 
        apellidos: 'Martínez', 
        departamentoId: ventas.id, 
        puestoId: vendedor.id, 
        fechaIngreso: new Date('2021-03-15'),
        rfc: 'ANAM900315XX2',
        curp: 'ANAM900315MNLGRS02',
        nss: '22345678902'
      },
      { 
        nombre: 'Roberto', 
        apellidos: 'López', 
        departamentoId: almacen.id, 
        puestoId: almacenista.id, 
        fechaIngreso: new Date('2022-01-20'),
        rfc: 'ROBL850120XX3',
        curp: 'ROBL850120HNLGRS03',
        nss: '32345678903'
      },
      { 
        nombre: 'María', 
        apellidos: 'Rodríguez', 
        departamentoId: admin.id, 
        puestoId: gerente.id, 
        fechaIngreso: new Date('2019-11-05'),
        rfc: 'MARR821105XX4',
        curp: 'MARR821105MNLGRS04',
        nss: '42345678904'
      },
    ]
  })

  console.log('Siembra completada con éxito.')
}

main()
  .catch((e) => {
    console.error('ERROR EN EL SEED:');
    if (e.message) console.error(e.message);
    else console.error(e);
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
