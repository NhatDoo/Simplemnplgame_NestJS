import { Module } from '@nestjs/common';
import { GameController } from './app.controller';
import { GameService } from './app.service';

@Module({
  imports: [],
  controllers: [GameController],
  providers: [GameService],
})
export class AppModule {}
