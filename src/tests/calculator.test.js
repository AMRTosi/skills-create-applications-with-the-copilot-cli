/**
 * Unit tests for calculator.js
 *
 * Covers all four basic operations:
 *   - Addition
 *   - Subtraction
 *   - Multiplication
 *   - Division (including division by zero edge case)
 *
 * Example operations from image: 2+3, 10-4, 45*2, 20/5
 */

const { add, subtract, multiply, divide } = require('../calculator');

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
