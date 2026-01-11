import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('usuarios')   // ⭐ Tabla real en Railway
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  correo: string;

  @Column({ name: 'pass' })
  password: string;

  @Column({ nullable: true })
  tel: string;

  @Column({ nullable: true })
  direc: string;

  @Column({ name: 'fecha_nacimiento', type: 'date', nullable: true })
  fechaNacimiento: string;
}
