import { MigrationInterface, QueryRunner } from 'typeorm';

const INDICES: [nombre: string, tabla: string, columna: string][] = [
  ['IDX_maintenance_client', 'maintenance', 'client_id'],
  ['IDX_maintenance_fecha', 'maintenance', 'fecha_mantencion'],
  [
    'IDX_maintenance_product_maintenance',
    'maintenance_product',
    'maintenance_id',
  ],
  ['IDX_maintenance_product_product', 'maintenance_product', 'product_id'],
  ['IDX_observaciones_registro', 'observaciones', 'registro_id'],
  ['IDX_uploaded_files_drive_id', 'uploaded_files', 'driveId'],
  ['IDX_uploaded_files_parent_id', 'uploaded_files', 'parentId'],
  ['IDX_comprobante_pago_parent', 'comprobante_pago', 'parentId'],
  ['IDX_repair_client', 'repair', 'client_id'],
  ['IDX_revestimiento_client', 'revestimiento', 'client_id'],
  [
    'IDX_extra_revestimiento_revestimiento',
    'extra_revestimiento',
    'revestimiento_id',
  ],
  [
    'IDX_revestimiento_imagen_revestimiento',
    'revestimiento_imagen',
    'revestimiento_id',
  ],
  ['IDX_product_history_product', 'product_history', 'product_id'],
];

export class AddIndicesBusqueda1798330000001 implements MigrationInterface {
  name = 'AddIndicesBusqueda1798330000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const [nombre, tabla, columna] of INDICES) {
      await queryRunner.query(
        `CREATE INDEX "${nombre}" ON "${tabla}" ("${columna}")`,
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const [nombre] of INDICES) {
      await queryRunner.query(`DROP INDEX "public"."${nombre}"`);
    }
  }
}
