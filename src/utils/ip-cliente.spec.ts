import { ipCliente } from './ip-cliente';

const peticion = (ip: string, cf?: string) => ({
  ip,
  headers: cf ? { 'cf-connecting-ip': cf } : {},
});

describe('ipCliente', () => {
  it('usa CF-Connecting-IP cuando la conexion llega desde Cloudflare', () => {
    expect(ipCliente(peticion('172.70.1.1', '200.1.1.1'))).toBe('200.1.1.1');
    expect(ipCliente(peticion('2606:4700::1', '200.1.1.1'))).toBe('200.1.1.1');
  });

  it('ignora la cabecera si la conexion no viene de Cloudflare', () => {
    expect(ipCliente(peticion('45.10.10.10', '200.1.1.1'))).toBe('45.10.10.10');
  });

  it('sin cabecera devuelve la IP de la conexion', () => {
    expect(ipCliente(peticion('172.70.1.1'))).toBe('172.70.1.1');
  });
});
