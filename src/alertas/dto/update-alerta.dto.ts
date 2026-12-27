import { IsBoolean } from 'class-validator';

export class UpdateAlertaDto {
  @IsBoolean()
  activa: boolean;
}
