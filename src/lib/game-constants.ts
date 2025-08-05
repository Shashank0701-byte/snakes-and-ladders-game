export const BOARD_SIZE = 10;
export const WINNING_SQUARE = 100;

export const SNAKES: { [start: number]: number } = {
  16: 6,
  47: 26,
  49: 11,
  56: 53,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  98: 78,
};

export const LADDERS: { [start: number]: number } = {
  1: 38,
  4: 14,
  9: 31,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  80: 100,
};

export const PLAYER_COLORS = ['#FF5733', '#33FF57', '#3357FF', '#FF33A1'];

export const getSquareCoordinates = (square: number) => {
  const adjustedSquare = WINNING_SQUARE - square;
  const y = Math.floor(adjustedSquare / BOARD_SIZE);
  let x = adjustedSquare % BOARD_SIZE;

  if (y % 2 !== 0) {
    x = BOARD_SIZE - 1 - x;
  }
  
  return {
    top: `${y * 10}%`,
    left: `${x * 10}%`,
  };
};
