class ArmstrnogNum {
  public static main(): void {
    let n: number = 153;
    this.isArmstrongNumber(n);
  }
  public static isArmstrongNumber(n: number) {
    let a: number = 0;
    let c: number = 0;
    let temp: number = n;
    while (n > 0) {
      a = a % 10;
      n = Math.floor(n / 10);
      c = c + a * a * a;
    }
    if (temp == c) {
      console.log(`${temp} number is Armstrong number`);
    } else {
      console.log(`${temp} number is Armstrong number`);
    }
  }
}
ArmstrnogNum.main();