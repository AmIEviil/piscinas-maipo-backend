import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAlertasCorreo1798330000000 implements MigrationInterface {
  name = 'CreateAlertasCorreo1798330000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "alertas_correo" ("clave" character varying(50) NOT NULL, "activa" boolean NOT NULL, CONSTRAINT "PK_alertas_correo" PRIMARY KEY ("clave"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "uploaded_files" ADD "compartido" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "uploaded_files" DROP COLUMN "compartido"`,
    );
    await queryRunner.query(`DROP TABLE "alertas_correo"`);
  }
}
