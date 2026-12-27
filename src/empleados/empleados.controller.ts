import {
  Body,
  Controller,
  Delete,
  Get,
  Logger,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { EmpleadosService } from './empleados.service';
import { FiltersEmployeesDto } from './dto/FiltersEmployees.dto';
import { Employee } from './entities/empleado.entity';
import { Roles } from '../auth/decorators/roles.decorator';
import { ROLES } from '../auth/roles/roles.constants';

@Controller('empleados')
@Roles(ROLES.SUPER_ADMIN)
export class EmpleadosController {
  private readonly logger = new Logger(EmpleadosController.name);

  constructor(private readonly empleadosService: EmpleadosService) {}

  @Get()
  findAll(@Query() filters?: FiltersEmployeesDto): Promise<Employee[]> {
    return this.empleadosService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    this.logger.log(`Obteniendo empleado con id: ${id}`);
    return this.empleadosService.findOne(id);
  }

  @Post()
  create(@Body() empleadoData: Partial<Employee>): Promise<Employee> {
    return this.empleadosService.createEmployee(empleadoData);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    // Partial: con la clase a secas, el whitelist del ValidationPipe descarta
    // todos los campos porque la entidad no tiene decoradores de validacion.
    @Body() empleadoData: Partial<Employee>,
  ) {
    this.logger.log(`Actualizando empleado con id: ${id}`);
    return this.empleadosService.update(id, empleadoData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.empleadosService.remove(id);
  }
}
