import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('docentes')   // <-- nombre real de la tabla de la VPN
export class CurpEntity {

  @PrimaryColumn()
  curp: string;
}
