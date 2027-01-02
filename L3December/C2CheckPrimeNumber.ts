class CheckPrintNumber {
  public static main(): void {
    let n: number = 3;
    if (this.isPrime(n)) {
      console.log(`${n} is prime`);
    } else {
      console.log(`${n} is not prime`);
    }
  }

  public static isPrime(n: number) {
    if (n <= 1) {
      return false;
    }
    for (let i = 2; i < n; i++) {
      if (n % i == 0) {
        return false;
      }
    }
    return true;
  }
}

CheckPrintNumber.main();
