const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')

const block_sice = 20
const board_width = 14
const board_height = 30

canvas.width = block_sice * board_width
canvas.height = block_sice * board_height

let score = 0
const scoreText = document.getElementById('score')

const piece = {
  position: {x: 5, y: 5},
  shape: [
    [1, 1],
    [1, 1]
  ]
}

const pieces = [
  [
    [1, 1],
    [1, 1],
  ],

  [
    [1, 1, 1, 1],
  ],

  [
    [0, 1, 0],
    [1, 1, 1],
  ],

  [
    [1, 1, 0],
    [0, 1, 1]
  ],

  [
    [1, 0],
    [1, 0],
    [1, 1]

  ]
]

const board = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1],
]

let dropCounter = 0
let lastTime = 0

function update(time = 0) {
  const dt = time - lastTime
  lastTime = time

  dropCounter += dt

  if (dropCounter > 1000) {
    piece.position.y++
    dropCounter = 0

    if (checkCollision()) {
      piece.position.y--
      solidifyPiece()
      removeRows()
    }
  }

  draw()
  
  requestAnimationFrame(update)
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  board.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value === 1) {
        ctx.fillStyle = 'blue'
        ctx.fillRect(x * block_sice, y * block_sice, block_sice, block_sice)
      }
    })
  })

  piece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value === 1) {
        ctx.fillStyle = 'red'
        ctx.fillRect(
          (piece.position.x + x) * block_sice,
          (piece.position.y + y) * block_sice,
          block_sice,
          block_sice
        )
      }
    })
  })

  scoreText.textContent = score * 10
}

function checkCollision() {
  return piece.shape.find((row, y) => {
    return row.find((value, x) => {
      return (
        value != 0 &&
        board[y + piece.position.y]?.[x + piece.position.x] != 0
      )
    })
  })
}

function solidifyPiece() {
  piece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value === 1) {
        board[y + piece.position.y][x + piece.position.x] = 1
      }
    })
  })

  piece.shape = pieces[Math.floor(Math.random() * pieces.length)]

  piece.position.x = 0
  piece.position.y = 0

  if (checkCollision()) {
    window.alert('Game Over!')
    board.forEach((row) => row.fill(0))
    window.location.reload()
  }
}

function removeRows() {
  const rowsToRemove = []

  board.forEach((row, y) => {
    if (row.every(value => value === 1)) {
      rowsToRemove.push(y)
    }
  })

  rowsToRemove.forEach(y => {
    board.splice(y, 1)
    const newRow = Array(board_width).fill(0)
    board.unshift(newRow)
    score++
  })
}

document.addEventListener('keydown', (e) => {
  switch(e.key) {
    case 'ArrowLeft': 
      piece.position.x-- 
      if (checkCollision()) {
        piece.position.x++
      }
    break
    case 'ArrowRight': 
      piece.position.x++
      if (checkCollision()) {
        piece.position.x--
      }
    break
    case 'ArrowDown': 
      piece.position.y++
      if (checkCollision()) {
        piece.position.y--
        solidifyPiece()
        removeRows()
      }
    break
    case 'ArrowUp': 
      const rotated = []

      for (let i = 0; i < piece.shape[0].length; i++) {
        const row = []

        for (let j = piece.shape.length - 1; j >= 0; j--) {
          row.push(piece.shape[j][i])
        }

        rotated.push(row)
      }

      const previousShape = piece.shape
      piece.shape = rotated
      if (checkCollision()) {
        piece.shape = previousShape
      }
    break
  }
})

update()