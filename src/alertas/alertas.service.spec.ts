import { NotFoundException } from '@nestjs/common';
import { AlertasService } from './alertas.service';

describe('AlertasService', () => {
  const repo = {
    find: jest.fn(),
    findOneBy: jest.fn(),
    save: jest.fn((fila: unknown) => Promise.resolve(fila)),
  };
  const service = new AlertasService(
    repo as never,
    { findAdminEmails: () => Promise.resolve(['a@b.cl']) } as never,
    { estaConfigurado: () => false } as never,
  );

  beforeEach(() => jest.clearAllMocks());

  it('una alerta sin fila guardada esta activa', async () => {
    repo.find.mockResolvedValue([{ clave: 'stock_bajo', activa: false }]);
    repo.findOneBy.mockResolvedValue(null);

    const { alertas } = await service.findAll();

    expect(alertas).toHaveLength(7);
    expect(alertas.filter((a) => !a.activa).map((a) => a.clave)).toEqual([
      'stock_bajo',
    ]);
    expect(await service.estaActiva('resumen_diario')).toBe(true);
  });

  it('no guarda claves que no existen', async () => {
    await expect(service.update('toString', false)).rejects.toThrow(
      NotFoundException,
    );
    expect(repo.save).not.toHaveBeenCalled();
  });
});
