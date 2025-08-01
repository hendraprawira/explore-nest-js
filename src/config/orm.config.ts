// orm.config.prod.ts
import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Goal } from 'src/goals/entities/goal.entity';

export default registerAs(
  'orm.config',
  (): TypeOrmModuleOptions => ({
    type: 'postgres',
    host: '172.31.238.189',
    port: 2067,
    username: 'postgres',
    password: 'postgres',
    database: 'goals',
    entities: [Goal],
    synchronize: true, // Disable this always in production
  }),
);
