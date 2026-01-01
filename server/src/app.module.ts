import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ConsumptionCategoryModule } from './consumptionCategory/consumptionCategory.module';
import { ConsumptionModule } from './consumption/consumption.module';
import { EarningModule } from './earning/earning.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    AuthModule,
    UserModule,
    ConsumptionCategoryModule,
    ConsumptionModule,
    EarningModule
  ],
})
export class AppModule {}
