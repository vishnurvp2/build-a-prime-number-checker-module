
function isPrime(num){
  // Numbers less than 2 (and non-integers) are not prime
  if (num < 2 || !Number.isInteger(num)) return false;
  
  // 2 is the only even prime number
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  // Check odd divisors up to the square root of num
  const limit = Math.sqrt(num);
  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
}

module.exports = {
  isPrime: isPrime
}