import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { Roles } from '../auth/decorators/roles.decorator';
import { ROLES } from '../auth/roles/roles.constants';
import { AlertasService } from './alertas.service';
import { UpdateAlertaDto } from './dto/update-alerta.dto';

@Controller('alertas')
@Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
export class AlertasController {
  constructor(private readonly alertasService: AlertasService) {}

  @Get()
  findAll() {
    return this.alertasService.findAll();
  }

  @Put(':clave')
  update(@Param('clave') clave: string, @Body() dto: UpdateAlertaDto) {
    return this.alertasService.update(clave, dto.activa);
  }
}
