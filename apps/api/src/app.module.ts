import { Module } from '@nestjs/common';
import { PersistenceModule } from './modules/persistence/persistence.module';
import { PlayersModule } from './modules/players/players.module';
import { QuestionPacksModule } from './modules/question-packs/question-packs.module';
import { RealtimeModule } from './modules/realtime/realtime.module';
import { HealthController } from './modules/health/health.controller';
import { ShopModule } from './modules/shop/shop.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admin/admin.module';
@Module({
  imports: [
    PersistenceModule,
    AuthModule,
    AdminModule,
    PlayersModule,
    QuestionPacksModule,
    RealtimeModule,
    ShopModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
