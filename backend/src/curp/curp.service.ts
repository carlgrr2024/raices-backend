import { Injectable, Logger } from '@nestjs/common';
import { CurpEntity } from './curp.entity';
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';
import { createVpnDataSource } from '../database/vpn.datasource';
import { Repository } from 'typeorm';

@Injectable()
export class CurpService {

  private logger = new Logger(CurpService.name);
  private vpnRepo: Repository<CurpEntity> | null = null;

  constructor() {}

  // Inicializar repositorio VPN de forma perezosa
  private async ensureVpnRepo(): Promise<Repository<CurpEntity>> {
    if (this.vpnRepo) return this.vpnRepo;

    // Crear e inicializar data source perezosamente
    const ds = createVpnDataSource();
    try {
      await ds.initialize();
      this.logger.log('vpnDataSource inicializada correctamente');
    } catch (err) {
      this.logger.error('No se pudo inicializar vpnDataSource:', err?.message || err);
      throw err;
    }

    this.vpnRepo = ds.getRepository(CurpEntity);
    return this.vpnRepo;
  }

  async validateCurp(curp: string, userId: number, useMock = false) {

    this.logger.log('Buscando CURP en la VPN:', curp);

    try {
      if (useMock) {
        this.logger.log('Forzando uso de mock para CURP:', curp);
        throw new Error('force_mock');
      }

      const repo = await this.ensureVpnRepo();
      const record = await repo.findOne({ where: { curp } });

      if (!record) {
        this.logger.log('CURP no encontrada en la VPN');
        return { valid: false };
      }

      this.logger.log('CURP encontrada:', JSON.stringify(record));

      // Solo comprobamos existencia en la VPN. No aplicamos descuentos aquí.
      return {
        valid: true,
        source: 'vpn',
      };

    } catch (err) {
      // Si falla la conexión a la VPN, usar un mock local para pruebas y loggear
      // si el error proviene de fuerza de mock, no lo logeamos como fallo de conexión
      if (err && err.message !== 'force_mock') {
        this.logger.error('Error conectando a la VPN para validar CURP:', err?.message || err);
      } else {
        this.logger.log('Usando mock por flag o forzado');
      }

      try {
        // Buscar mock en varias ubicaciones (dist y src) para soportar dev/build
        const candidates = [
          join(__dirname, 'curp.mock.json'), // dist path when running compiled code
          join(process.cwd(), 'src', 'curp', 'curp.mock.json'), // dev path
          join(process.cwd(), 'backend', 'src', 'curp', 'curp.mock.json'),
        ];

        let raw: string | null = null;
        for (const p of candidates) {
          if (existsSync(p)) {
            raw = readFileSync(p, { encoding: 'utf8' });
            this.logger.log(`Usando mock CURP desde: ${p}`);
            break;
          }
        }

        if (!raw) {
          this.logger.error('No se encontró curp.mock.json en rutas esperadas:', candidates.join(', '));
          return { valid: false, error: 'vpn_unreachable', message: err?.message };
        }

        const list = JSON.parse(raw) as Array<{ curp: string; descuento: number }>;
        const found = list.find((r) => r.curp === curp);

        if (found) {
          // Encontrado en mock: devolver sólo existencia.
          return { valid: true, source: 'mock' };
        }

        return { valid: false, error: 'vpn_unreachable', message: err?.message };

      } catch (innerErr) {
        this.logger.error('Error leyendo mock CURP:', innerErr);
        return { valid: false, error: 'vpn_unreachable', message: err?.message };
      }
    }
  }
}
