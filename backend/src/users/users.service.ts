import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User, 'railwayConnection')
    private readonly userRepository: Repository<User>,
  ) {}

  // ---------------------------------------
  // CREAR USUARIO (REGISTRO)
  // ---------------------------------------
  async createUser(dto: any) {
  const hashedPassword = await bcrypt.hash(dto.password, 10);

  const user = this.userRepository.create({
    nombre: dto.nombre || dto.name,
    correo: dto.correo || dto.email,
    password: hashedPassword,
  });

  return await this.userRepository.save(user);
}


  // ---------------------------------------
  // BUSCAR POR EMAIL (LOGIN Y VALIDACIONES)
  // ---------------------------------------
  async findByEmail(email: string) {
    console.log('BUSCANDO EMAIL EN DB:', email);
    return await this.userRepository.findOne({ where: { correo: email } });
  }

  // ---------------------------------------
  // ACTUALIZAR PERFIL (NOMBRE, CORREO, TELEFONO, DIRECCION, FECHA NAC)
  // ---------------------------------------
  async updateProfile(id: number, dto: { nombre?: string; correo?: string; tel?: string; direc?: string; fechaNacimiento?: string }) {
    await this.userRepository.update(id, {
      nombre: dto.nombre,
      correo: dto.correo,
      tel: dto.tel,
      direc: dto.direc,
      fechaNacimiento: dto.fechaNacimiento,
    });
    return this.userRepository.findOne({ where: { id } });
  }

  // ---------------------------------------
  // ACTUALIZAR DESCUENTO DESDE EL MÓDULO DE CURP (COMENTADO - columnas no existen en tabla)
  // ---------------------------------------
  // async actualizarDescuento(id: number, descuento: number) {
  //   await this.userRepository.update(id, {
  //     descuento,
  //     tieneDescuento: true,
  //   });
  // }
}

