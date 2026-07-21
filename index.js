/**
 * sp-number-kit
 * A small collection of handy number utility functions.
 */

/** Check if a number is even */
function isEven(num) {
  return num % 2 === 0;
}

/** Check if a number is odd */
function isOdd(num) {
  return num % 2 !== 0;
}

/** Check if a number is prime */
function isPrime(num) {
  if (!Number.isInteger(num) || num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

/** Check if a number is positive */
function isPositive(num) {
  return num > 0;
}

/** Check if a number is negative */
function isNegative(num) {
  return num < 0;
}

/** Calculate factorial of a non-negative integer */
function factorial(num) {
  if (!Number.isInteger(num) || num < 0) {
    throw new Error('factorial() requires a non-negative integer');
  }
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }
  return result;
}

/** Greatest common divisor of two integers */
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

/** Least common multiple of two integers */
function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

/** Random integer in range [min, max], inclusive */
function randomInRange(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Clamp a number within a min/max range */
function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

/** Average of an array of numbers */
function average(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error('average() requires a non-empty array of numbers');
  }
  const sum = arr.reduce((acc, n) => acc + n, 0);
  return sum / arr.length;
}

/** Round a number to a given number of decimal places */
function roundTo(num, decimals = 0) {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
}

module.exports = {
  isEven,
  isOdd,
  isPrime,
  isPositive,
  isNegative,
  factorial,
  gcd,
  lcm,
  randomInRange,
  clamp,
  average,
  roundTo,
};
