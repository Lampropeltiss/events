import buildControlPanel from "./panels";
import buildBoard from "./board";

import "../../css/game.css"

class Game {
    constructor() {
        this.panel = buildControlPanel();
        this.boardSideSize = 4;
        this.board = buildBoard(this.boardSideSize);
        this.intervalId;
        this.caught = 0;
        this.missed = 0;
        this.goblinNum = 0;
    }

    _toggleButtons() {
        this.panel.startButton.classList.toggle('button-off');
        this.panel.stopButton.classList.toggle('button-off');
    }

    _startGame() {
        this.panel.caught.textContent = 0;
        this.panel.missed.textContent = 0;
        this.panel.gameLog.textContent = '';
        this.panel.result.textContent = '';
        this.panel.result.classList.remove('game-win');
        this.panel.result.classList.remove('game-fail');
        this.board.board.classList.remove('game-win');
        this.board.board.classList.remove('game-fail');
        this.board.board.classList.add('game-run');
        this._runGoblins();
        this._toggleButtons();
    }

    _stopGame() {
        this._removeGoblin();
        clearInterval(this.intervalId);
        this.caught = 0;
        this.missed = 0;
        this.goblinNum = 0;
        this._toggleButtons();
        this.board.board.classList.remove('game-run');
    }

    _runGoblins() {
        setTimeout(() => {
            this.board.placeGoblinRandomly();

            this.intervalId = setInterval(() => {
                this.board.placeGoblinRandomly();
                this.goblinNum += 1;

                if (this.caught + this.missed < this.goblinNum) {
                    this.missed += 1;
                    this.panel.missed.textContent = String(this.missed);
                    this.panel.gameLog.innerHTML += 'Missed :(<br>';
                }

                if (this.missed === 5) {
                    this._stopGame();
                    this.panel.result.innerHTML += 'FAIL!<br>';
                    this.panel.result.classList.add('game-fail');
                    this.board.board.classList.add('game-fail');
                }

                if (this.caught === 5) {
                    this._stopGame();
                    this.panel.result.innerHTML += 'WIN!<br>';
                    this.panel.result.classList.add('game-win');
                    this.board.board.classList.add('game-win');
                }
            }, 1000);
        }, 1000);

    }

    _removeGoblin() {
        if (this.intervalId) clearInterval(this.intervalId);
        this.board.goblin.remove();
    }

    runGame() {
        this.panel.startButton.addEventListener('click', () => this._startGame());

        this.panel.stopButton.addEventListener('click', () => this._stopGame());

        this.board.goblin.addEventListener('click', () => {
            this.board.goblin.remove();
            this.caught += 1;
            this.panel.caught.textContent = String(this.caught);
            this.panel.gameLog.innerHTML += 'Caught!<br>';
        });
    }
}

export default function runGame() {
    const goblinsGame = new Game;
    goblinsGame.runGame();
}