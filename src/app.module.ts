import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import ormConfig from './config/orm.config';
import { Goal } from './goals/entities/goal.entity';
import { GoalsController } from './goals/goals.controller';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [ormConfig],
      expandVariables: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory:
        ormConfig,
    }),
    TypeOrmModule.forFeature([Goal]),
    UserModule,
  ],
  controllers: [AppController, GoalsController],
  providers: [AppService],
})
export class AppModule {}
