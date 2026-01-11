import { Module } from '@nestjs/common';
import { CurpService } from './curp.service';
import { CurpController } from './curp.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [CurpController],
  providers: [CurpService],
})
export class CurpModule {}
