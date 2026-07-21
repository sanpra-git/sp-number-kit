const {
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
} = require('./index');

function assert(condition, message) {
  if (!condition) {
    throw new Error('Test failed: ' + message);
  }
  console.log('✓ ' + message);
}

assert(isEven(4) === true, 'isEven(4) is true');
assert(isOdd(3) === true, 'isOdd(3) is true');
assert(isPrime(7) === true, 'isPrime(7) is true');
assert(isPrime(4) === false, 'isPrime(4) is false');
assert(isPositive(5) === true, 'isPositive(5) is true');
assert(isNegative(-5) === true, 'isNegative(-5) is true');
assert(factorial(5) === 120, 'factorial(5) is 120');
assert(gcd(12, 18) === 6, 'gcd(12, 18) is 6');
assert(lcm(4, 6) === 12, 'lcm(4, 6) is 12');
assert(clamp(15, 0, 10) === 10, 'clamp(15, 0, 10) is 10');
assert(average([1, 2, 3, 4]) === 2.5, 'average([1,2,3,4]) is 2.5');
assert(roundTo(3.14159, 2) === 3.14, 'roundTo(3.14159, 2) is 3.14');

const r = randomInRange(1, 10);
assert(r >= 1 && r <= 10, 'randomInRange(1, 10) is within range');

console.log('\nAll tests passed!');
