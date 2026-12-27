import { ValidationPipe } from '@nestjs/common';
import { EmpleadosController } from './empleados.controller';

describe('EmpleadosController', () => {
  it('update recibe los campos despues del ValidationPipe', async () => {
    const [, metatype] = Reflect.getMetadata(
      'design:paramtypes',
      EmpleadosController.prototype,
      'update',
    ) as [unknown, new () => unknown];

    const pipe = new ValidationPipe({ transform: true, whitelist: true });
    const cuerpo = (await pipe.transform(
      { sueldo: 600000 },
      { type: 'body', metatype },
    )) as unknown;

    expect(cuerpo).toEqual({ sueldo: 600000 });
  });
});
