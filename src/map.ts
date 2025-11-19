import { Player } from './player';

export class MapBoard {
  readonly SIZE = 24;
  cell_name: string[] = Array.from({ length: this.SIZE }, (_, i) => `Cell ${i + 1}`);
  cell_price: number[] = Array.from({ length: this.SIZE }, () => 100); // giá mặc định
  cell_owner: (Player | null)[] = Array.from({ length: this.SIZE }, () => null);

  // Player đi xúc xắc
  movePlayer(player: Player): number {
    const dice = Math.floor(Math.random() * 6) + 1; // 1–6
    console.log(`${player.name} rolls ${dice}`);

    // Di chuyển player
    player.position = (player.position + dice) % this.SIZE;

    // Nếu ô có owner khác, trừ tiền
    const owner = this.cell_owner[player.position];
    if (owner && owner !== player) {
      player.money -= this.cell_price[player.position];
      owner.money += this.cell_price[player.position];
      console.log(`${player.name} trả ${this.cell_price[player.position]} cho ${owner.name}`);
    }

    // Đánh dấu owner hiện tại nếu chưa có
    if (!this.cell_owner[player.position]) {
      this.cell_owner[player.position] = player;
      console.log(`${player.name} sở hữu ${this.cell_name[player.position]}`);
    }

    return player.position; // trả về ô hiện tại
  }

  getBoardState() {
    return this.cell_name.map((name, i) => ({
      index: i,
      name,
      price: this.cell_price[i],
      owner: this.cell_owner[i]?.name ?? null,
    }));
  }
}
