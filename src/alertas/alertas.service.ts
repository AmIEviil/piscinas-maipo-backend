import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MailService } from '../mail/mail.service';
import { UsersService } from '../users/users.service';
import { ALERTAS, ClaveAlerta } from './alertas.catalogo';
import { AlertaCorreo } from './entities/alerta-correo.entity';

@Injectable()
export class AlertasService {
  constructor(
    @InjectRepository(AlertaCorreo)
    private readonly alertaRepository: Repository<AlertaCorreo>,
    private readonly usersService: UsersService,
    private readonly mailService: MailService,
  ) {}

  async findAll() {
    const [filas, destinatarios] = await Promise.all([
      this.alertaRepository.find(),
      this.usersService.findAdminEmails(),
    ]);
    const activaPorClave = new Map(filas.map((f) => [f.clave, f.activa]));

    return {
      correoConfigurado: this.mailService.estaConfigurado(),
      destinatarios,
      alertas: Object.entries(ALERTAS).map(([clave, alerta]) => ({
        clave,
        ...alerta,
        activa: activaPorClave.get(clave) ?? true,
      })),
    };
  }

  async update(clave: string, activa: boolean) {
    if (!Object.hasOwn(ALERTAS, clave)) {
      throw new NotFoundException(`Alerta ${clave} no existe`);
    }
    return this.alertaRepository.save({ clave, activa });
  }

  async estaActiva(clave: ClaveAlerta): Promise<boolean> {
    const fila = await this.alertaRepository.findOneBy({ clave });
    return fila?.activa ?? true;
  }
}
