export interface Estado {
  id: number;
  nombre: string;
}

export interface Ciudad {
  id: number;
  nombre: string;
  estadoId: number;
}

export interface Sucursal {
  id: number;
  nombre: string;
  ciudadId: number;
  direccion: string;
}

export interface Departamento {
  id: number;
  nombre: string;
  sucursalId: number;
}

export interface Puesto {
  id: number;
  nombre: string;
  salarioBase: number;
}

export interface Empleado {
  id: number;
  nombre: string;
  apellidos: string;
  rfc?: string;
  curp?: string;
  nss?: string;
  departamentoId: number;
  puestoId: number;
  fechaIngreso: string;
  activo: boolean;
}

export interface Nomina {
  id: number;
  fechaProcesado: string;
  periodo: string;
  empleadoId: number;
  salarioBase: number;
  percepciones: number;
  deducciones: number;
  totalNeto: number;
}
