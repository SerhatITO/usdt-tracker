import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UsdtListenerService } from './usdt-listener.service';
import { FirebaseService } from './firebase.service';
import { TokenStoreService } from './token-store.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [UsdtListenerService, FirebaseService, TokenStoreService],
})
export class AppModule {}
