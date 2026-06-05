// Modelo que representa un registro de parqueo

export interface Parqueo {

  // Identificador del cliente
  idCliente: number;

  // Nombre del propietario del vehículo
  nombre: string;

  // Código generado para el ingreso
  codigoIngreso: string;

  // Color del automóvil
  colorAutomovil: string;

  // Número de placa
  numeroPlaca: number;

  // Tipo de parqueo seleccionado
  seleccionParqueo: string;
}
