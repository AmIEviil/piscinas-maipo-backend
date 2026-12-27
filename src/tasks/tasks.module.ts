import { Module } from '@nestjs/common';
import { TasksService } from './task.service';
import { ScheduleModule } from '@nestjs/schedule';
import { ProductsModule } from '../products/products.module';
import { PagosModule } from '../pagos/pagos.module';
import { UsersModule } from '../users/users.module';
import { MaintenanceModule } from '../maintenance/maintenance.module';
import { AlertasModule } from '../alertas/alertas.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ProductsModule,
    PagosModule,
    UsersModule,
    MaintenanceModule,
    AlertasModule,
  ],
  providers: [TasksService],
})
export class TasksModule {}
