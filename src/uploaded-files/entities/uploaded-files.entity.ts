import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class UploadedFiles {
  @PrimaryGeneratedColumn('increment')
  fileId: number;

  @Column({ type: 'varchar', length: 255 })
  filename: string;

  @Column({ type: 'varchar' })
  type_file: string;

  @Column({ type: 'bigint' })
  size: number;

  @Column({ type: 'varchar', length: 100 })
  mimeType: string;

  @Index('IDX_uploaded_files_drive_id')
  @Column()
  driveId: string;

  @Column({ type: 'varchar', length: 500 })
  driveUrl: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  uploadDate: Date;

  @Index('IDX_uploaded_files_parent_id')
  @Column({ type: 'uuid', nullable: false })
  parentId: string;

  /** Ya tiene permiso de lectura por enlace en Drive. */
  @Column({ type: 'boolean', default: false })
  compartido: boolean;
}
