import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from '../clients/entities/clients.entity';
import { Maintenance } from '../maintenance/entities/maintenance.entity';
import { aClaveFecha } from '../clients/utils/dias.utils';
import { hoyEnChile } from '../utils/fecha-chile';

@Injectable()
export class MetricsService {
  constructor(
    @InjectRepository(Client)
    private clientRepo: Repository<Client>,
    @InjectRepository(Maintenance)
    private maintenanceRepo: Repository<Maintenance>,
  ) {}

  // Mantenciones por cada día hábil actual
  async getDailyMetrics() {
    const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];

    // El contenedor corre en UTC, así que toISOString() adelanta el día a
    // partir de las 20:00 de Chile: a esa hora "hoy" pasaba a ser mañana,
    // realizadas daba 0 y todas las mantenciones aparecían como faltantes.
    // Se calcula la fecha en la zona del negocio y se compara como texto para
    // que no vuelva a cruzar el día en ninguna zona horaria.
    const hoy = aClaveFecha(hoyEnChile());

    type TotalPorDia = { dia: string; total: string };

    // Solo clientes activos: un cliente dado de baja ya no tiene mantención
    // programada, pero seguía sumando a programadas y a faltantes.
    const [programadasPorDia, realizadasPorDia] = await Promise.all([
      this.clientRepo
        .createQueryBuilder('c')
        .select('c.dia_mantencion', 'dia')
        .addSelect('COUNT(*)', 'total')
        .where('c.isActive = true')
        .groupBy('c.dia_mantencion')
        .getRawMany<TotalPorDia>(),
      this.maintenanceRepo
        .createQueryBuilder('m')
        .innerJoin('m.client', 'c')
        .select('c.dia_mantencion', 'dia')
        .addSelect('COUNT(*)', 'total')
        .where('m.fechaMantencion = :hoy', { hoy })
        .andWhere('m.realizada = true')
        .andWhere('c.isActive = true')
        .groupBy('c.dia_mantencion')
        .getRawMany<TotalPorDia>(),
    ]);

    // COUNT llega como texto desde Postgres.
    const totalDe = (filas: TotalPorDia[], dia: string) =>
      Number(filas.find((fila) => fila.dia === dia)?.total ?? 0);

    return diasSemana.map((dia) => {
      const programadas = totalDe(programadasPorDia, dia);
      const realizadas = totalDe(realizadasPorDia, dia);
      return {
        dia,
        programadas,
        realizadas,
        faltantes: Math.max(programadas - realizadas, 0),
      };
    });
  }

  // Mantenciones totales en la semana actual
  async getWeeklyMetrics() {
    const startOfWeek = hoyEnChile();
    // Lunes: getUTCDay() va de 0 (domingo) a 6 (sábado)
    startOfWeek.setUTCDate(
      startOfWeek.getUTCDate() - ((startOfWeek.getUTCDay() + 6) % 7),
    );
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setUTCDate(startOfWeek.getUTCDate() + 6); // Domingo

    const desde = aClaveFecha(startOfWeek);
    const hasta = aClaveFecha(endOfWeek);
    return {
      semana: `${desde} al ${hasta}`,
      ...(await this.contarMantenciones(desde, hasta)),
    };
  }

  // Mantenciones en un rango de fechas (mes)
  async getMonthlyMetrics(from: string, to: string) {
    return {
      desde: from,
      hasta: to,
      ...(await this.contarMantenciones(from, to)),
    };
  }

  private async contarMantenciones(desde: string, hasta: string) {
    const fila = await this.maintenanceRepo
      .createQueryBuilder('m')
      .select('COUNT(*)', 'programadas')
      .addSelect('COUNT(*) FILTER (WHERE m.realizada = true)', 'realizadas')
      .where('m.fechaMantencion BETWEEN :desde AND :hasta', { desde, hasta })
      .getRawOne<{ programadas: string; realizadas: string }>();

    const programadas = Number(fila?.programadas ?? 0);
    const realizadas = Number(fila?.realizadas ?? 0);
    return { programadas, realizadas, faltantes: programadas - realizadas };
  }
}
