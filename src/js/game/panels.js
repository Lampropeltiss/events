import "../../css/buttons.css"

class controlPanel {
    constructor() {
        this._buttonsPanel = document.querySelector('.game-controls');
        this.startButton = document.createElement('button');
        this.stopButton = document.createElement('button');

        this.scorePanel = document.querySelector('.game-score');
        this.caught = this.scorePanel.querySelector('.game-caught');
        this.missed = this.scorePanel.querySelector('.game-missed');
        this.gameLog = this.scorePanel.querySelector('.game-log');
        this.result = this.scorePanel.querySelector('.game-result');
    }

    drawPanel() {
        this.startButton.innerText = 'Start game';
        this._buttonsPanel.appendChild(this.startButton);
        this.stopButton.innerText = 'Stop game';
        this.stopButton.classList.toggle('button-off');
        this._buttonsPanel.appendChild(this.stopButton);
    }
}

export default function buildControlPanel() {
    const panel = new controlPanel;
    panel.drawPanel();
    return panel;
}

console.log("controls.js included");
