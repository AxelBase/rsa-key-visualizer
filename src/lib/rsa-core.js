// src/lib/rsa-core.js

// Helper: Check if a number is prime (simple trial division for small nums)
function isPrime(num) {
  if (num <= 1n) return false;
  if (num <= 3n) return true;
  if (num % 2n === 0n || num % 3n === 0n) return false;
  for (let i = 5n; i * i <= num; i += 6n) {
    if (num % i === 0n || num % (i + 2n) === 0n) return false;
  }
  return true;
}

// Helper: Greatest Common Divisor (Euclidean algorithm)
function gcd(a, b) {
  while (b !== 0n) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

// Helper: Modular Inverse using Extended Euclidean Algorithm
function modInverse(e, phi) {
  let [old_r, r] = [e, phi];
  let [old_s, s] = [1n, 0n];
  while (r !== 0n) {
    let quotient = old_r / r;
    [old_r, r] = [r, old_r - quotient * r];
    [old_s, s] = [s, old_s - quotient * s];
  }
  if (old_r < 0n) old_s = -old_s;
  return (old_s + phi) % phi; // Ensure positive
}

// Helper: Modular Exponentiation (efficient)
function modPow(base, exp, mod) {
  let result = 1n;
  base = base % mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) {
      result = (result * base) % mod;
    }
    exp = exp >> 1n;
    base = (base * base) % mod;
  }
  return result;
}

// Generate RSA Key Pair
function generateKeyPair(p, q) {
  p = BigInt(p);
  q = BigInt(q);

  if (!isPrime(p) || !isPrime(q)) {
    throw new Error('Both p and q must be prime numbers.');
  }
  if (p === q) {
    throw new Error('p and q must be distinct primes.');
  }

  const n = p * q;
  const phi = (p - 1n) * (q - 1n);

  // Try default e=65537, fallback to finding a small coprime e
  let e = 65537n;
  if (gcd(e, phi) !== 1n) {
    e = 3n;
    while (gcd(e, phi) !== 1n) {
      e += 2n;
    }
  }

  const d = modInverse(e, phi);

  return { n, phi, e, d };
}

// Encrypt message m (BigInt) with public key (e, n)
function encrypt(m, e, n) {
  m = BigInt(m);
  if (m <= 0n || m >= n) {
    throw new Error('Message m must satisfy 0 < m < n.');
  }
  return modPow(m, e, n);
}

// Decrypt ciphertext c (BigInt) with private key (d, n)
function decrypt(c, d, n) {
  c = BigInt(c);
  return modPow(c, d, n);
}

export { generateKeyPair, encrypt, decrypt, isPrime };