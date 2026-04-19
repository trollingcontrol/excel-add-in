/**
 * Calculates the factorial of a number and returns an array with the intermediate results for each step of the calculation.
 * @customfunction
 * @param n Number to calculate the factorial of
 * @returns {number[][]} An array of arrays, where each inner array contains the intermediate result of the factorial calculation at each step.
 */
export function factorialRow(n: number): number[][] {
  const result: number[] = [ 1 ];
  let factorial = 1;

  for (let i = 1; i <= n; i++) {
    factorial *= i;
    result.push(factorial);
  }

  return [result];
}