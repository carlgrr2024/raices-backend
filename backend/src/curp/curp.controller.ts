import { Controller, Post, Body } from '@nestjs/common';
import { CurpService } from './curp.service';

@Controller('curp')
export class CurpController {

  constructor(private readonly curpService: CurpService) {}

  @Post('validate')
  async validate(@Body() body: any) {
    // body: { curp, userId, useMock? }
    const useMock = body.useMock === true;
    return this.curpService.validateCurp(body.curp, body.userId, useMock);
  }
}
