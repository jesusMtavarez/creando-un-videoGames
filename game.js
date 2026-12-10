const canvas = document.querySelector('#game');
const game = canvas.getContext('2d');
const btnUp = document.querySelector('#up');
const btnLeft = document.querySelector('#left');
const btnRight = document.querySelector('#right');
const btnDown = document.querySelector('#down');
const btnRestart = document.querySelector('#restart');
const spanLives = document.querySelector('#lives');
const spanTime = document.querySelector('#time');
const spanRecord = document.querySelector('#record');
const pResult = document.querySelector('#result');
let canvasSize;
let elementsSize;
let level = 0;
let lives = 3;
let timeStart;
let timeInterval;
let runFinished = false;
const playerPosition = {
  x: undefined,
  y: undefined,
};
const giftPosition = {
  x: undefined,
  y: undefined,
};
let enemyPositions = [];
window.addEventListener('load', setCanvasSize);
window.addEventListener('resize', setCanvasSize);

function stopTimer() {
  if (timeInterval !== undefined) {
    clearInterval(timeInterval);
    timeInterval = undefined;
  }
}

function restartGame() {
  stopTimer();
  level = 0;
  lives = 3;
  timeStart = undefined;
  runFinished = false;
  playerPosition.x = undefined;
  playerPosition.y = undefined;
  pResult.textContent = 'Nueva partida';
  startGame();
}

function setCanvasSize() {
  const previousSize = elementsSize;
  canvasSize = Math.round(Math.min(window.innerWidth, window.innerHeight) * 0.7);
  canvas.width = canvasSize;
  canvas.height = canvasSize;
  elementsSize = canvasSize / 10;
  if (previousSize && playerPosition.x !== undefined) {
    playerPosition.x = Math.round(playerPosition.x / previousSize) * elementsSize;
    playerPosition.y = Math.round(playerPosition.y / previousSize) * elementsSize;
  }
  startGame();
}

function startGame() {
  game.font = elementsSize + 'px Verdana';
  game.textAlign = 'end';
  const map = maps[level];
  if (!map) {
    if (!runFinished) gameWin();
    return;
  }
  if (!runFinished && timeStart === undefined) {
    timeStart = Date.now();
    showTime();
    showRecord();
    timeInterval = setInterval(showTime, 100);
  }
  
  const mapRows = map.trim().split('\n');
  const mapRowCols = mapRows.map(row => row.trim().split(''));
  console.log({map, mapRows, mapRowCols});
  showLives();
  
  enemyPositions = [];
  game.clearRect(0,0,canvasSize, canvasSize);
  mapRowCols.forEach((row, rowI) => {
    row.forEach((col, colI) => {
      const emoji = emojis[col];
      const posX = elementsSize * (colI + 1);
      const posY = elementsSize * (rowI + 1);
      if (col == 'O') {
        if (!playerPosition.x && !playerPosition.y) {
          playerPosition.x = posX;
          playerPosition.y = posY;
          console.log({playerPosition});
          // console.log({playerPosition});
        }
      } else if (col == 'I') {
        giftPosition.x = posX;
        giftPosition.y = posY;
      } else if (col == 'X') {
        enemyPositions.push({
          x: posX,
          y: posY,
        });
      }
      
      game.fillText(emoji, posX, posY);
    });
  });
  if (runFinished) {
    game.fillText(emojis['PLAYER'], playerPosition.x, playerPosition.y);
    return;
  }
  movePlayer();
}
function movePlayer() {
  const giftCollisionX = playerPosition.x.toFixed(3) == giftPosition.x.toFixed(3);
  const giftCollisionY = playerPosition.y.toFixed(3) == giftPosition.y.toFixed(3);
  const giftCollision = giftCollisionX && giftCollisionY;
  
  if (giftCollision) {
    levelWin();
    return;
  }
  const enemyCollision = enemyPositions.find(enemy => {
    const enemyCollisionX = enemy.x.toFixed(3) == playerPosition.x.toFixed(3);
    const enemyCollisionY = enemy.y.toFixed(3) == playerPosition.y.toFixed(3);
    return enemyCollisionX && enemyCollisionY;
  });
  
  if (enemyCollision) {
    levelFail();
    return;
  }
  game.fillText(emojis['PLAYER'], playerPosition.x, playerPosition.y);
}
function levelWin() {
  if (level === maps.length - 1) {
    game.fillText(emojis['PLAYER'], playerPosition.x, playerPosition.y);
    gameWin();
    return;
  }
  level++;
  startGame();
}
function finishRun() {
  runFinished = true;
  showTime();
  stopTimer();
}
function levelFail() {
  lives--;
  if (lives === 0) {
    showLives();
    finishRun();
    pResult.textContent = 'Sin vidas. Pulsa Reiniciar para jugar de nuevo.';
    return;
  }
  playerPosition.x = undefined;
  playerPosition.y = undefined;
  startGame();
}
function gameWin() {
  finishRun();
  const recordTime = localStorage.getItem('record_time');
  const playerTime = Number(spanTime.textContent);
  if (recordTime === null || playerTime < Number(recordTime)) {
    localStorage.setItem('record_time', playerTime);
    showRecord();
    pResult.textContent = '¡Terminaste! Nuevo récord. Pulsa Reiniciar para volver a jugar.';
  } else {
    pResult.textContent = '¡Terminaste! Pulsa Reiniciar para intentar superar tu récord.';
  }
}
function showLives() {
  const heartsArray = Array(lives).fill(emojis['HEART']); // [1,2,3]
  
  spanLives.innerHTML = "";
  heartsArray.forEach(heart => spanLives.append(heart));
}
function showTime() {
  spanTime.textContent = Date.now() - timeStart;
}
function showRecord() {
  spanRecord.textContent = localStorage.getItem('record_time') ?? '—';
}

const directions = {
  ArrowUp: [0, -1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowDown: [0, 1],
};

function move(dx, dy) {
  if (runFinished || playerPosition.x === undefined) return;
  const col = Math.round(playerPosition.x / elementsSize) + dx;
  const row = Math.round(playerPosition.y / elementsSize) + dy;
  if (col < 1 || col > 10 || row < 1 || row > 10) return;
  playerPosition.x = col * elementsSize;
  playerPosition.y = row * elementsSize;
  startGame();
}

window.addEventListener('keydown', (event) => {
  const direction = directions[event.key];
  if (!direction) return;
  event.preventDefault();
  move(...direction);
});
btnUp.addEventListener('click', () => move(...directions.ArrowUp));
btnLeft.addEventListener('click', () => move(...directions.ArrowLeft));
btnRight.addEventListener('click', () => move(...directions.ArrowRight));
btnDown.addEventListener('click', () => move(...directions.ArrowDown));
btnRestart.addEventListener('click', restartGame);
