import { Injectable, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // VALIDAR LOGIN
  async validateUser(email: string, password: string) {
    console.log('EMAIL RECIBIDO:', email);
    console.log('PASSWORD RECIBIDO:', password);

    const user = await this.usersService.findByEmail(email);
    console.log('USUARIO ENCONTRADO:', user);

    if (!user) return null;

    const match = await bcrypt.compare(password, user.password);
    console.log('MATCH PASSWORD:', match);

    return match ? user : null;
  }

  // GENERAR TOKEN
  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  // REGISTRO CORREGIDO: NO SE HASHEA AQUÍ
  async register(dto: any) {
    const { name, email, password } = dto;

    if (!name || !email || !password) {
      throw new BadRequestException('Todos los datos son obligatorios');
    }

    const exists = await this.usersService.findByEmail(email);
    if (exists) {
      throw new BadRequestException('El correo ya está registrado');
    }

    // se envía sin hash → UsersService.createUser lo hashea
    const newUser = await this.usersService.createUser({
      nombre: name,
      correo: email,
      password,
    });

    return {
      id: newUser.id,
      nombre: newUser.nombre,
      correo: newUser.correo,
    };
  }
}
