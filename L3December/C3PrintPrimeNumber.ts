class PrintPrimeNumber {
  public static main(): void {
    let n: number = 100;
    this.printPrimeNumber1To100(n);
  }

  public static printPrimeNumber1To100(n: number) {
    let result: number[] = new Array<number>();
    let s: number;

    for (let i = 2; i < n; i++) {
      s = 0;
      for (let j = 2; j < i; j++) {
        if (i % j === 0) {
          s = 1;
          break;
        }
      }
      if (s === 0) {
        result.push(i);
      }
    }
    console.log(result.join(" "));
  }
}

PrintPrimeNumber.main();
