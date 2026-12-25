import { describe, expect, it } from "vitest";
import { isValidSudoku } from "./solution";

const validBoard = [
  ["5", "3", ".", ".", "7", ".", ".", ".", "."],
  ["6", ".", ".", "1", "9", "5", ".", ".", "."],
  [".", "9", "8", ".", ".", ".", ".", "6", "."],
  ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
  ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
  ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
  [".", "6", ".", ".", ".", ".", "2", "8", "."],
  [".", ".", ".", "4", "1", "9", ".", ".", "5"],
  [".", ".", ".", ".", "8", ".", ".", "7", "9"],
];

function emptyBoard(): string[][] {
  return Array.from({ length: 9 }, () => Array(9).fill("."));
}

describe("isValidSudoku", () => {
  it("accepts the example board", () => {
    expect(isValidSudoku(validBoard)).toBe(true);
  });

  it("rejects a duplicate in a column", () => {
    const board = validBoard.map((row) => [...row]);
    board[0][0] = "8"; // column 0 already has an 8 at row 3
    expect(isValidSudoku(board)).toBe(false);
  });

  it("accepts an empty board", () => {
    expect(isValidSudoku(emptyBoard())).toBe(true);
  });

  it("rejects a duplicate in a row", () => {
    const board = emptyBoard();
    board[4][1] = "9";
    board[4][7] = "9";
    expect(isValidSudoku(board)).toBe(false);
  });

  it("rejects a duplicate inside a 3x3 box only", () => {
    const board = emptyBoard();
    board[0][0] = "4";
    board[2][2] = "4"; // different row and column, same box
    expect(isValidSudoku(board)).toBe(false);
  });

  it("allows the same digit in different boxes, rows, and columns", () => {
    const board = emptyBoard();
    board[0][0] = "4";
    board[3][4] = "4";
    board[6][8] = "4";
    expect(isValidSudoku(board)).toBe(true);
  });
});
