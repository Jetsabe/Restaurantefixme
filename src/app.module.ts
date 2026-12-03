import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { DishesModule } from './dishes/dishes.module.js';
import { OrdersModule } from './orders/orders.module.js';
import {
  envValidationOptions,
  envValidationSchema,
} from './config/env.validation.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
        ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
   
    }),
    ObserveModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        appKey: configService.get<string>('OBSERVE_APP_KEY'),
        appSecret: configService.get<string>('OBSERVE_APP_SECRET'),
        serviceId: configService.get<string>(
          'OBSERVE_SERVICE_ID',
          'my-frist-app-nest',
        ),
      }),
    }),

     
    PrismaModule,
    AuthModule,
    UsersModule,
    CategoriesModule,
    DishesModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

