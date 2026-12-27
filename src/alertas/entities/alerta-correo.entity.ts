import { Column, Entity, PrimaryColumn } from 'typeorm';

/** Solo guarda lo que alguien cambio: una alerta sin fila esta activa. */
@Entity('alertas_correo')
export class AlertaCorreo {
  @PrimaryColumn({ type: 'varchar', length: 50 })
  clave: string;

  @Column({ type: 'boolean' })
  activa: boolean;
}
