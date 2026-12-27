import * as dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { Client } from './clients/entities/clients.entity';
import { ClientHistory } from './clients/entities/client-history.entity';
import { Product } from './products/entities/product.entity';
import { ProductHistory } from './products/entities/product-history';
import { Maintenance } from './maintenance/entities/maintenance.entity';
import { MaintenanceProduct } from './maintenance/entities/maintenance-product.entity';
import { Revestimiento } from './revestimientos/entities/revestimiento.entity';
import { ExtraRevestimiento } from './revestimientos/entities/extra-revestimiento.entity';
import { Repair } from './repairs/entities/repair.entity';
import { ProductType } from './products/entities/product-type';
import { MaintenanceTemporality } from './clients/entities/frecuency-maintenance';
import { User } from './users/entities/user.entity';
import { Role } from './users/entities/role.entity';
import { RoleUser } from './users/entities/role-user.entity';
import { RevestimientoImagen } from './revestimientos/entities/revestimiento-imagen.entity';
import { UploadedFiles } from './uploaded-files/entities/uploaded-files.entity';
import { ComprobantePago } from './pagos/entities/comprobante-pago.entity';
import { PushSubscriptionEntity } from './notifications/entities/push-subscription.entity';
import { AlertaCorreo } from './alertas/entities/alerta-correo.entity';
import { Employee } from './empleados/entities/empleado.entity';
import { EmployeeNote } from './empleados/entities/employee_notes.entity';
import { Vehicle } from './vehicles/entities/vehicle.entity';
import { Observaciones } from './observaciones/entity/observaciones.entity';
import { MigrationAudit } from './migraciones/entities/migration-audit.entity';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [
    Product,
    ProductHistory,
    Client,
    ClientHistory,
    Maintenance,
    MaintenanceProduct,
    Revestimiento,
    ExtraRevestimiento,
    Repair,
    ProductType,
    MaintenanceTemporality,
    User,
    Role,
    RoleUser,
    RevestimientoImagen,
    UploadedFiles,
    ComprobantePago,
    PushSubscriptionEntity,
    AlertaCorreo,
    Employee,
    EmployeeNote,
    Vehicle,
    Observaciones,
    MigrationAudit,
  ],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
});
