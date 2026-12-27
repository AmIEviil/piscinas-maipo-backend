import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Observaciones } from './entity/observaciones.entity';
import { EntityManager, In, Repository } from 'typeorm';

@Injectable()
export class ObservacionesService {
  constructor(
    @InjectRepository(Observaciones)
    private observacionesRepository: Repository<Observaciones>,
  ) {}

  findAll(): Promise<Observaciones[]> {
    return this.observacionesRepository.find();
  }

  findByEntity(tipoEntidad: string): Promise<Observaciones[]> {
    return this.observacionesRepository.find({ where: { tipoEntidad } });
  }

  findByRegistroId(registro_id: string): Promise<Observaciones[]> {
    return this.observacionesRepository.find({ where: { registro_id } });
  }

  findByRegistroIds(registroIds: string[]): Promise<Observaciones[]> {
    return this.observacionesRepository.find({
      where: { registro_id: In(registroIds) },
    });
  }

  /** `manager`: el de la transaccion de quien llama, si tiene una. */
  async createObservacion(
    observacionData: Partial<Observaciones>,
    manager: EntityManager = this.observacionesRepository.manager,
  ): Promise<Observaciones> {
    return manager.save(manager.create(Observaciones, observacionData));
  }

  async updateObservacion(
    id: string,
    observacionData: Partial<Observaciones>,
  ): Promise<any> {
    const observacionToUpdate = await this.observacionesRepository.findOneBy({
      id,
    });
    if (!observacionToUpdate) {
      throw new Error(`Observacion with id ${id} not found`);
    }
    const resultado = await this.observacionesRepository.update(
      id,
      observacionData,
    );
    return resultado;
  }

  async deleteObservacion(id: string): Promise<void> {
    await this.observacionesRepository.delete(id);
  }
}
