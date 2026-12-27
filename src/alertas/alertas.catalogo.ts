/** Correos automaticos. Los horarios reales estan en tasks/task.service.ts. */
export const ALERTAS = {
  stock_bajo: {
    nombre: 'Stock bajo',
    descripcion: 'Productos agotados o bajo su mínimo.',
    frecuencia: 'Todos los días, 08:00',
  },
  cuentas_pendientes: {
    nombre: 'Cuentas pendientes',
    descripcion: 'Clientes con mantenciones sin pagar y su total.',
    frecuencia: 'Todos los días, 08:00',
  },
  resumen_diario: {
    nombre: 'Resumen diario de mantenciones',
    descripcion: 'Mantenciones registradas en el día.',
    frecuencia: 'Lunes a viernes, 23:00',
  },
  resumen_mantenciones: {
    nombre: 'Resumen semanal de mantenciones',
    descripcion:
      'Mantenciones de la semana, productos usados y próxima semana.',
    frecuencia: 'Domingos, 21:00',
  },
  pagos_recientes: {
    nombre: 'Pagos recientes',
    descripcion: 'Comprobantes de pago de los últimos 7 días.',
    frecuencia: 'Lunes, 08:00',
  },
  resumen_semanal: {
    nombre: 'Resumen semanal de stock y pagos',
    descripcion: 'Totales de productos con stock bajo y pagos recibidos.',
    frecuencia: 'Lunes, 08:00',
  },
  consolidado_mensual: {
    nombre: 'Consolidado mensual',
    descripcion: 'Mantenciones, productos y deudas del mes anterior.',
    frecuencia: 'Día 1 de cada mes, 09:00',
  },
} as const;

export type ClaveAlerta = keyof typeof ALERTAS;
