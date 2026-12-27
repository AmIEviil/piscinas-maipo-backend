import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { AlertasController } from './alertas.controller';
import { AlertasService } from './alertas.service';
import { AlertaCorreo } from './entities/alerta-correo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AlertaCorreo]), UsersModule],
  controllers: [AlertasController],
  providers: [AlertasService],
  exports: [AlertasService],
})
export class AlertasModule {}
