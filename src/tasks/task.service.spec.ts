import { TasksService } from './task.service';

describe('TasksService', () => {
  const mail = {
    sendDailyMaintenanceSummary: jest.fn(),
    sendPendingPaymentsAlert: jest.fn(),
    sendWeeklySummary: jest.fn(),
  };
  const maintenance = { findByDate: jest.fn().mockResolvedValue([]) };
  const estaActiva = jest.fn();
  const service = new TasksService(
    mail as never,
    { getLowStockProducts: () => Promise.resolve([]) } as never,
    { findRecentPayments: () => Promise.resolve([]) } as never,
    { findAdminEmails: () => Promise.resolve(['a@b.cl']) } as never,
    maintenance as never,
    { estaActiva } as never,
  );

  beforeEach(() => jest.clearAllMocks());
  afterEach(() => jest.useRealTimers());

  it('el resumen de las 23:00 consulta el dia de Chile, no el de UTC', async () => {
    jest.useFakeTimers().setSystemTime(new Date('2026-12-29T02:00:00Z'));
    estaActiva.mockResolvedValue(true);

    await service.handleDailyMaintenanceSummary();

    const [[fecha]] = maintenance.findByDate.mock.calls as [[Date]];
    expect(fecha.toISOString().slice(0, 10)).toBe('2026-12-28');
    expect(mail.sendDailyMaintenanceSummary).toHaveBeenCalledTimes(1);
  });

  it('no envia una alerta desactivada', async () => {
    estaActiva.mockImplementation((clave: string) =>
      Promise.resolve(clave === 'resumen_semanal'),
    );

    await service.handleDailyMaintenanceSummary();
    await service.handleWeeklyNotifications();

    expect(mail.sendDailyMaintenanceSummary).not.toHaveBeenCalled();
    expect(mail.sendPendingPaymentsAlert).not.toHaveBeenCalled();
    expect(mail.sendWeeklySummary).toHaveBeenCalledTimes(1);
  });
});
