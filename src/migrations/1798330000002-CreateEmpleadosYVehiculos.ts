import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEmpleadosYVehiculos1798330000002
  implements MigrationInterface
{
  name = 'CreateEmpleadosYVehiculos1798330000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "employees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nombre" character varying NOT NULL, "apellido" character varying NOT NULL, "rut" character varying NOT NULL, "dv" character varying NOT NULL, "email" character varying, "telefono" character varying NOT NULL, "direccion" character varying NOT NULL, "fechaInicioContrato" date NOT NULL, "fechaFinContrato" date, "sueldo" integer NOT NULL, "tipoContrato" character varying NOT NULL, "estado" character varying NOT NULL DEFAULT 'ACTIVO', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "grupo" character varying NOT NULL, CONSTRAINT "UQ_beeca1c63b21ec6c30db0dd77ef" UNIQUE ("rut"), CONSTRAINT "PK_b9535a98350d5b26e7eb0c26af4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "employee_notes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "descripcion" character varying NOT NULL, "value" character varying, "tipo" character varying, "fechaCreacion" TIMESTAMP NOT NULL DEFAULT now(), "employee_id" uuid, CONSTRAINT "PK_6e756ba7f186b50a1d39eb276d5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "employee_notes" ADD CONSTRAINT "FK_246642c428ada37e2ca0ea16ab4" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `CREATE TABLE "vehicle" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "placa" character varying NOT NULL, "marca" character varying NOT NULL, "modelo" character varying NOT NULL, "anio" integer NOT NULL, "color" character varying NOT NULL, "ultima_mantencion" TIMESTAMP NOT NULL, "kilometraje" integer NOT NULL, "tipo_combustible" character varying, "chofer_asignado" character varying, "copiloto_asignado" character varying, "isActive" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_d96b6b6013877780c7c35b27877" UNIQUE ("placa"), CONSTRAINT "PK_187fa17ba39d367e5604b3d1ec9" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "vehicle"`);
    await queryRunner.query(`DROP TABLE "employee_notes"`);
    await queryRunner.query(`DROP TABLE "employees"`);
  }
}
