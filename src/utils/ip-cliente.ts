import { BlockList, isIPv6 } from 'net';
import type { Request } from 'express';

// Rangos publicados en https://www.cloudflare.com/ips/
const RANGOS_CLOUDFLARE = [
  '173.245.48.0/20',
  '103.21.244.0/22',
  '103.22.200.0/22',
  '103.31.4.0/22',
  '141.101.64.0/18',
  '108.162.192.0/18',
  '190.93.240.0/20',
  '188.114.96.0/20',
  '197.234.240.0/22',
  '198.41.128.0/17',
  '162.158.0.0/15',
  '104.16.0.0/13',
  '104.24.0.0/14',
  '172.64.0.0/13',
  '131.0.72.0/22',
  '2400:cb00::/32',
  '2606:4700::/32',
  '2803:f800::/32',
  '2405:b500::/32',
  '2405:8100::/32',
  '2a06:98c0::/29',
  '2c0f:f248::/32',
];

const cloudflare = new BlockList();
for (const rango of RANGOS_CLOUDFLARE) {
  const [red, prefijo] = rango.split('/');
  cloudflare.addSubnet(red, Number(prefijo), isIPv6(red) ? 'ipv6' : 'ipv4');
}

/**
 * IP real de quien hace la peticion.
 *
 * El proxy del servidor informa la IP de Cloudflare, no la del usuario; esa
 * viene en CF-Connecting-IP. Solo se le cree a esa cabecera si la conexion
 * llego desde Cloudflare: cualquiera puede escribirla entrando directo.
 */
export function ipCliente(req: Pick<Request, 'ip' | 'headers'>): string {
  const ip = req.ip ?? '';
  const informada = req.headers['cf-connecting-ip'];
  const vieneDeCloudflare =
    ip !== '' && cloudflare.check(ip, isIPv6(ip) ? 'ipv6' : 'ipv4');
  return vieneDeCloudflare && typeof informada === 'string' ? informada : ip;
}
