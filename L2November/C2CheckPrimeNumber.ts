class CheckPrimeNumber {
  public static main() {
    let n: number = 3;
    if (this.isPrime(n)) {
      console.log(`${n} is prime Number`);
    } else {
      console.log(`${n} is not prime Number`);
    }
  }

  public static isPrime(n: number): boolean {
    if (n <= 1) {
      return false;
    }
    for (let i = 2; i < n; i++) {
      if (n % i === 0) {
        return false;
      }
    }
    return true;
  }
}

CheckPrimeNumber.main();

/* A Prime Number is a number that is divisible by only two numbers: 1 and itself.
In simple words, a prime number has exactly two factors:
1. 1
2. The number itself. */
