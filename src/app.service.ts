import { Injectable } from '@nestjs/common';
import { Player } from './player';
import { MapBoard } from './map';

@Injectable()
export class GameService {
  private map = new MapBoard();
  private players: Player[] = [];

  addPlayer(name: string, money: number): Player {
    const player = new Player(name, money);
    this.players.push(player);
    return player;
  }

  getPlayers(): Player[] {
    return this.players;
  }

  rollDice(playerName: string) {
    const player = this.players.find(p => p.name === playerName);
    if (!player) throw new Error('Player not found');
    const position = this.map.movePlayer(player);
    return {
      player: player.name,
      position: position + 1,
      money: player.money,
      board: this.map.getBoardState(),
    };
  }

  getMap() {
    return this.map.getBoardState();
  }
}
