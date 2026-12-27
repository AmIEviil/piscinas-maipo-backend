import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ClientsModule } from './clients/clients.module';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { ProductsModule } from './products/products.module';
import { RepairsModule } from './repairs/repairs.module';
import { RevestimientosModule } from './revestimientos/revestimientos.module';
import { MetricsModule } from './metrics/metrics.module';
import { AuthModule } from './auth/auth.module';
import { HttpModule } from '@nestjs/axios';
import { CloudinaryModule } from './cloudinary/clodinary.module';
import { MigracionesModule } from './migraciones/migraciones.module';
import { ObservacionesController } from './observaciones/observaciones.controller';
import { ObservacionesModule } from './observaciones/observaciones.module';
import { TasksModule } from './tasks/tasks.module';
import { PdfModule } from './pdf/pdf.module';
import { GoogleDriveModule } from './google-drive/google-drive.module';
import { UploadedFilesModule } from './uploaded-files/uploaded-files.module';
import { PagosModule } from './pagos/pagos.module';
import { EmpleadosModule } from './empleados/empleados.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { MailModule } from './mail/mail.module';
import { NotificationsModule } from './notifications/notifications.module';
import { GlobalJwtAuthGuard } from './auth/guards/global-jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import { AlertasModule } from './alertas/alertas.module';
import { ipCliente } from './utils/ip-cliente';
import type { Request } from 'express';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot({
      // Sin `name`: los @Throttle({ default }) solo pisan al limite "default".
      throttlers: [{ ttl: 60_000, limit: 120 }],
      getTracker: (req) => ipCliente(req as Request),
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV !== 'production', // Solo en desarrollo
      // En produccion no hay synchronize y la imagen no trae ts-node para
      // correr el CLI, asi que las migraciones pendientes se aplican al arrancar.
      migrationsRun: process.env.NODE_ENV === 'production',
      extra: {
        max: 10,
        idleTimeoutMillis: 30000,
      },
      migrations: [__dirname + '/migrations/*{.ts,.js}'],
    }),
    UsersModule,
    ClientsModule,
    MaintenanceModule,
    ProductsModule,
    RepairsModule,
    RevestimientosModule,
    MetricsModule,
    AuthModule,
    HttpModule,
    CloudinaryModule,
    MigracionesModule,
    ObservacionesModule,
    TasksModule,
    PdfModule,
    GoogleDriveModule,
    UploadedFilesModule,
    PagosModule,
    EmpleadosModule,
    VehiclesModule,
    MailModule,
    NotificationsModule,
    AlertasModule,
  ],
  controllers: [AppController, ObservacionesController],
  providers: [
    AppService,
    { provide: APP_GUARD, useClass: GlobalJwtAuthGuard },
    // Debe ir despues del JWT: necesita request.user ya cargado
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
