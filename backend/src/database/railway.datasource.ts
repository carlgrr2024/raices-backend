import { DataSource } from 'typeorm';
import { User } from '../users/user.entity';

export const railwayDataSource = new DataSource({
  type: 'mysql',
  host: process.env.MYSQLHOST,
  port: Number(process.env.MYSQLPORT),
  username: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  entities: [User],
  synchronize: false,
  logging: false,
});
