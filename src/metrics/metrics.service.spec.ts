import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MetricsService } from './metrics.service';
import { Client } from '../clients/entities/clients.entity';
import { Maintenance } from '../maintenance/entities/maintenance.entity';

const mockRepository = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  delete: jest.fn(),
  count: jest.fn(),
  createQueryBuilder: jest.fn(() => ({
    where: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    getMany: jest.fn().mockResolvedValue([]),
    getCount: jest.fn().mockResolvedValue(0),
  })),
});

describe('MetricsService', () => {
  let service: MetricsService;
  let clientRepo: { createQueryBuilder: jest.Mock };
  let maintenanceRepo: { createQueryBuilder: jest.Mock };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MetricsService,
        { provide: getRepositoryToken(Client), useFactory: mockRepository },
        {
          provide: getRepositoryToken(Maintenance),
          useFactory: mockRepository,
        },
      ],
    }).compile();

    service = module.get<MetricsService>(MetricsService);
    clientRepo = module.get(getRepositoryToken(Client));
    maintenanceRepo = module.get(getRepositoryToken(Maintenance));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('getDailyMetrics arma los cinco dias con una consulta por tabla', async () => {
    const consulta = (filas: object[]) => {
      const qb: Record<string, jest.Mock> = {};
      for (const metodo of [
        'select',
        'addSelect',
        'innerJoin',
        'where',
        'andWhere',
        'groupBy',
      ])
        qb[metodo] = jest.fn().mockReturnValue(qb);
      qb.getRawMany = jest.fn().mockResolvedValue(filas);
      return qb;
    };
    clientRepo.createQueryBuilder.mockReturnValue(
      consulta([
        { dia: 'Lunes', total: '4' },
        { dia: 'Martes', total: '1' },
        { dia: 'Sábado', total: '9' },
      ]),
    );
    maintenanceRepo.createQueryBuilder.mockReturnValue(
      consulta([
        { dia: 'Lunes', total: '3' },
        { dia: 'Martes', total: '2' },
      ]),
    );

    expect(await service.getDailyMetrics()).toEqual([
      { dia: 'Lunes', programadas: 4, realizadas: 3, faltantes: 1 },
      { dia: 'Martes', programadas: 1, realizadas: 2, faltantes: 0 },
      { dia: 'Miércoles', programadas: 0, realizadas: 0, faltantes: 0 },
      { dia: 'Jueves', programadas: 0, realizadas: 0, faltantes: 0 },
      { dia: 'Viernes', programadas: 0, realizadas: 0, faltantes: 0 },
    ]);
    expect(clientRepo.createQueryBuilder).toHaveBeenCalledTimes(1);
    expect(maintenanceRepo.createQueryBuilder).toHaveBeenCalledTimes(1);
  });
});
