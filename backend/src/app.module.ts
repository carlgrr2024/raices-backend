import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

// Módulos de features
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { CurpModule } from './curp/curp.module';

// Controllers & Services
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Entidades
import { User } from './users/user.entity';
import { CurpEntity } from './curp/curp.entity';

@Module({
  imports: [
    // 1️⃣ CARGAR VARIABLES DE ENTORNO
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // 2️⃣ CONEXIÓN PRINCIPAL (Railway - Para usuarios)
    TypeOrmModule.forRoot({
      name: 'railwayConnection',
      type: 'mysql',
      host: process.env.MYSQLHOST,
      port: Number(process.env.MYSQLPORT),
      username: process.env.MYSQLUSER,
      password: process.env.MYSQLPASSWORD,
      database: process.env.MYSQLDATABASE,
      entities: [User], // Solo entidades de esta BD
      synchronize: false,
      logging: true,
    }),


    // 4️⃣ REGISTRAR ENTIDADES POR CONEXIÓN
    TypeOrmModule.forFeature([User], 'railwayConnection'),

    // 5️⃣ JWT Configuration
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your_super_secret_key_change_this_in_production',
      signOptions: { expiresIn: '24h' },
      global: true,
    }),

    // 6️⃣ Passport
    PassportModule,

    // 7️⃣ MÓDULOS DE FEATURES
    UsersModule,
    AuthModule,
    CurpModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
