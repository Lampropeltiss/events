import "../../css/board.css"
import "../../css/goblin.css"
import goblinImage from '../../img/goblin.png';

class Board {
  constructor(sideSize) {
    this.board = document.querySelector('.game-board');
    this._boardSize = sideSize * sideSize;
    this.board.style.setProperty('--size', sideSize);
    this._lastCell = -1;

    this.goblin = document.createElement('img');
  }

  build() {
    for (let i = 0; i < this._boardSize; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      this.board.appendChild(cell);
    }
  }

  getRandomCell() {
    let randomCellNum;
    do {
      randomCellNum = Math.floor(Math.random() * this._boardSize);
    } while (
      randomCellNum === this._lastCell
    )
    const cell = this.board.children[randomCellNum];
    this._lastCell = randomCellNum;
    return cell;
  }

  initGoblin() {
    this.goblin.src = goblinImage;
    this.goblin.className = 'goblin';
    this.goblin.alt = 'Goblin';
  }

  placeGoblinRandomly() {
    const cell = this.getRandomCell();
    this.initGoblin();
    cell.appendChild(this.goblin);
  }
}

export default function buildBoard(sideSize) {
  const board = new Board(sideSize);
  board.build();
  return board;
}

console.log("board.js included");