import { getFactorialMode } from "../util";

/**
 * Calculates the factorial of a number and returns an array with the intermediate results for each step of the calculation.
 * @customfunction
 * @param n Number to calculate the factorial of
 * @returns {string[][]} An array of arrays, where each inner array contains the intermediate result of the factorial calculation at each step.
 */
export function factorialRow(n: number): string[][] {
  const result: bigint[] = [ 1n ];
  for (let i = 1; i <= n; i++) {
    result.push(getFactorial(i));
  }
  if (getFactorialMode() === "row") {
    return [ result.map(String) ];
  }
  return result.map(value => [ String(value) ]);
}

const cache: Map<number, bigint> = new Map([
    [0, 1n],
    [1, 1n],
  ]);

let maxCached: number = 1;

function getFactorial(n: number): bigint {
  if (n < 0) {
    throw new Error("Input must be a non-negative integer.");
  }
  if (cache.has(n)) {
      return cache.get(n)!;
  }
  let result = cache.get(maxCached)!;
  for (let i = maxCached + 1; i <= n; i++) {
    result = result * BigInt(i);
    cache.set(i, result);
  }
  maxCached = n;
  return result;
}