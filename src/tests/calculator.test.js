/**
 * Unit tests for calculator.js
 *
 * Covers all operations:
 *   - Addition
 *   - Subtraction
 *   - Multiplication
 *   - Division (including division by zero edge case)
 *   - Modulo (including modulo by zero edge case)
 *   - Power / Exponentiation
 *   - Square Root (including negative number edge case)
 *
 * Example operations from image: 2+3, 10-4, 45*2, 20/5, 5%2, 2^3, √16
 */

const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

// --- Addition ---
describe('add', () => {
  test('2 + 3 = 5 (from image)', () => expect(add(2, 3)).toBe(5));
  test('adds positive numbers', () => expect(add(10, 20)).toBe(30));
  test('adds negative numbers', () => expect(add(-4, -6)).toBe(-10));
  test('adds a positive and a negative number', () => expect(add(15, -5)).toBe(10));
  test('adds zero to a number', () => expect(add(7, 0)).toBe(7));
  test('adds two zeros', () => expect(add(0, 0)).toBe(0));
  test('adds decimal numbers', () => expect(add(1.5, 2.5)).toBeCloseTo(4));
});

// --- Subtraction ---
describe('subtract', () => {
  test('10 - 4 = 6 (from image)', () => expect(subtract(10, 4)).toBe(6));
  test('subtracts positive numbers', () => expect(subtract(20, 8)).toBe(12));
  test('subtracts to produce a negative result', () => expect(subtract(3, 9)).toBe(-6));
  test('subtracts negative numbers', () => expect(subtract(-5, -3)).toBe(-2));
  test('subtracts zero', () => expect(subtract(10, 0)).toBe(10));
  test('subtracts a number from itself', () => expect(subtract(5, 5)).toBe(0));
  test('subtracts decimal numbers', () => expect(subtract(5.5, 2.2)).toBeCloseTo(3.3));
});

// --- Multiplication ---
describe('multiply', () => {
  test('45 * 2 = 90 (from image)', () => expect(multiply(45, 2)).toBe(90));
  test('multiplies positive numbers', () => expect(multiply(6, 7)).toBe(42));
  test('multiplies by zero', () => expect(multiply(99, 0)).toBe(0));
  test('multiplies negative numbers', () => expect(multiply(-3, -4)).toBe(12));
  test('multiplies a positive and a negative number', () => expect(multiply(5, -3)).toBe(-15));
  test('multiplies by one (identity)', () => expect(multiply(8, 1)).toBe(8));
  test('multiplies decimal numbers', () => expect(multiply(2.5, 4)).toBeCloseTo(10));
});

// --- Division ---
describe('divide', () => {
  test('20 / 5 = 4 (from image)', () => expect(divide(20, 5)).toBe(4));
  test('divides positive numbers', () => expect(divide(10, 2)).toBe(5));
  test('divides to produce a decimal result', () => expect(divide(7, 2)).toBeCloseTo(3.5));
  test('divides negative numbers', () => expect(divide(-12, -3)).toBe(4));
  test('divides a negative by a positive', () => expect(divide(-15, 3)).toBe(-5));
  test('divides zero by a number', () => expect(divide(0, 5)).toBe(0));
  test('divides by one (identity)', () => expect(divide(9, 1)).toBe(9));

  // Edge case: division by zero
  test('throws an error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });
  test('throws an error when dividing zero by zero', () => {
    expect(() => divide(0, 0)).toThrow('Division by zero');
  });
});

// --- Modulo ---
describe('modulo', () => {
  test('5 % 2 = 1 (from image)', () => expect(modulo(5, 2)).toBe(1));
  test('returns zero when evenly divisible', () => expect(modulo(10, 5)).toBe(0));
  test('works with larger divisor', () => expect(modulo(3, 7)).toBe(3));
  test('works with negative dividend', () => expect(modulo(-7, 3)).toBe(-1));
  test('works with negative divisor', () => expect(modulo(7, -3)).toBe(1));
  test('returns zero when dividend is zero', () => expect(modulo(0, 5)).toBe(0));

  // Edge case: modulo by zero
  test('throws an error when modulo by zero', () => {
    expect(() => modulo(10, 0)).toThrow('Modulo by zero');
  });
});

// --- Power ---
describe('power', () => {
  test('2 ^ 3 = 8 (from image)', () => expect(power(2, 3)).toBe(8));
  test('raises a number to the power of 0 (always 1)', () => expect(power(5, 0)).toBe(1));
  test('raises a number to the power of 1 (identity)', () => expect(power(9, 1)).toBe(9));
  test('raises a number to a negative exponent', () => expect(power(2, -1)).toBeCloseTo(0.5));
  test('raises a negative base to an even exponent', () => expect(power(-3, 2)).toBe(9));
  test('raises a negative base to an odd exponent', () => expect(power(-2, 3)).toBe(-8));
  test('raises 0 to a positive exponent', () => expect(power(0, 5)).toBe(0));
  test('raises a decimal base', () => expect(power(2.5, 2)).toBeCloseTo(6.25));
});

// --- Square Root ---
describe('squareRoot', () => {
  test('√16 = 4 (from image)', () => expect(squareRoot(16)).toBe(4));
  test('√9 = 3', () => expect(squareRoot(9)).toBe(3));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('√2 returns an irrational result', () => expect(squareRoot(2)).toBeCloseTo(1.414));
  test('√0.25 = 0.5', () => expect(squareRoot(0.25)).toBeCloseTo(0.5));

  // Edge case: square root of a negative number
  test('throws an error for negative input', () => {
    expect(() => squareRoot(-1)).toThrow('Square root of negative number');
  });
  test('throws an error for any negative number', () => {
    expect(() => squareRoot(-100)).toThrow('Square root of negative number');
  });
});
