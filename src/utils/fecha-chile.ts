/**
 * Dia actual en Chile, como Date fijado al mediodia UTC.
 *
 * El contenedor corre en UTC: desde las 20:00 o 21:00 de Chile, new Date() ya
 * esta en el dia siguiente. Al mediodia, tanto getDate() como toISOString()
 * dan el dia correcto en cualquiera de las dos zonas.
 */
export function hoyEnChile(ahora = new Date()): Date {
  const clave = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago',
  }).format(ahora);
  return new Date(`${clave}T12:00:00Z`);
}
