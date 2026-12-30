// Jiki exercise: Look Around
// Uses Jiki's own commands (repeat, look, move, turnLeft, turnRight),
// so it runs on jiki.io but not in regular JavaScript.

function isSafe(direction) {
  let square = look(direction)
  return square !== "wall" && square !== "fire" && square !== "poop"
}

function canTurnLeft() {
  return isSafe("left")
}

function canTurnRight() {
  return isSafe("right")
}

function canMove() {
  return isSafe("ahead")
}

function turnAround() {
  turnLeft()
  turnLeft()
}

repeat(50) {
  if (canTurnLeft()) {
    turnLeft()
    move()
  } else if (canMove()) {
    move()
  } else if (canTurnRight()) {
    turnRight()
    move()
  } else {
    turnAround()
  }
}
