import { Estado, Ciudad, Sucursal, Departamento, Puesto, Empleado } from '../types';

export const estados: Estado[] = [
  { id: 1, nombre: 'Nuevo León' },
  { id: 2, nombre: 'Coahuila' },
];

export const ciudades: Ciudad[] = [
  { id: 1, nombre: 'Monterrey', estadoId: 1 },
  { id: 2, nombre: 'San Pedro', estadoId: 1 },
  { id: 3, nombre: 'Saltillo', estadoId: 2 },
];

export const sucursales: Sucursal[] = [
  { id: 1, nombre: 'Sucursal Centro', ciudadId: 1, direccion: 'Av. Constitución 123' },
  { id: 2, nombre: 'Sucursal Valle', ciudadId: 2, direccion: 'Vasconcelos 456' },
];

export const departamentos: Departamento[] = [
  { id: 1, nombre: 'Ventas', sucursalId: 1 },
  { id: 2, nombre: 'Almacén', sucursalId: 1 },
  { id: 3, nombre: 'Administración', sucursalId: 2 },
];

export const puestos: Puesto[] = [
  { id: 1, nombre: 'Gerente', salarioBase: 45000 },
  { id: 2, nombre: 'Vendedor', salarioBase: 15000 },
  { id: 3, nombre: 'Almacenista', salarioBase: 12000 },
];

export const empleados: Empleado[] = [
  { id: 1, nombre: 'Carlos', apellidos: 'García', departamentoId: 1, puestoId: 1, fechaIngreso: '2020-05-10', activo: true },
  { id: 2, nombre: 'Ana', apellidos: 'Martínez', departamentoId: 1, puestoId: 2, fechaIngreso: '2021-03-15', activo: true },
  { id: 3, nombre: 'Roberto', apellidos: 'López', departamentoId: 2, puestoId: 3, fechaIngreso: '2022-01-20', activo: true },
  { id: 4, nombre: 'María', apellidos: 'Rodríguez', departamentoId: 3, puestoId: 1, fechaIngreso: '2019-11-05', activo: true },
];
