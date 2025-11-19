import { Controller, Get, Post, Body } from '@nestjs/common';
import { GameService } from './app.service';
import { ApiTags } from '@nestjs/swagger';

class AddPlayerDto {
  name: string;
  money: number;
}

class RollDiceDto {
  playerName: string;
}

@ApiTags('game')
@Controller('game')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Post('player')
  addPlayer(@Body() dto: AddPlayerDto) {
    return this.gameService.addPlayer(dto.name, dto.money);
  }

  @Post('roll')
  rollDice(@Body() dto: RollDiceDto) {
    return this.gameService.rollDice(dto.playerName);
  }

  @Get('map')
  getMap() {
    return this.gameService.getMap();
  }

  @Get('players')
  getPlayers() {
    return this.gameService.getPlayers();
  }
}
