class SumOfDigit {
  public static main(): void {
    let n: number = 123;
    this.sumOfDigit(n);
  }

  public static sumOfDigit(n: number) {
    let a: number = 0;
    let sum: number = 0;
    let temp: number = n;
    while (n > 0) {
      a = n % 10;
      n = Math.floor(n / 10);
      sum += a;
    }
    console.log(`${temp} of digit is : ${sum}`);
  }
}

SumOfDigit.main();
