class PrintEvenNumber {
  public static main(): void {
    let n: number = 100;
    this.printEvenNumber(n);
  }
  public static printEvenNumber(n: number) {
    let even: number[] = new Array<number>();
    for (let i = 1; i <= n; i++) {
      if (i % 2 === 0) {
        even.push(i);
      }
    }
    console.log(even.join(" "));
    
  }
}


PrintEvenNumber.main();