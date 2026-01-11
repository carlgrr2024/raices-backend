import { DataSource, DataSourceOptions } from 'typeorm';
import { CurpEntity } from '../curp/curp.entity';

export function createVpnDataSource(): DataSource {
  const options: DataSourceOptions = {
    type: 'mysql',
    host: process.env.VPN_DB_HOST || '127.0.0.1',
    port: Number(process.env.VPN_DB_PORT) || 3306,
    username: process.env.VPN_DB_USER,
    password: process.env.VPN_DB_PASSWORD,
    database: process.env.VPN_DB_DATABASE,
    entities: [CurpEntity],
    synchronize: false,
    logging: false,
    extra: {
      connectTimeout: 10000,
    },
  };

  return new DataSource(options);
}
