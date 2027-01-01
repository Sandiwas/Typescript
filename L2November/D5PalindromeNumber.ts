class PalindromeNumber {
  public static main(): void {
    let n: number = 121;
    this.isPalindromeNumber(n);
  }

  public static isPalindromeNumber(n: number) {
    let remiander: number = 0;
    let reverse: number = 0;
    let temp: number = n;
    while (n > 0) {
      remiander = n % 10;
      reverse = reverse * 10 + remiander;
      n = Math.floor(n / 10);
    }
    if (temp === reverse) {
      console.log(`${temp} is palindrome number`);
    } else {
      console.log(`${temp} is not palindrome number`);
    }
  }
}

PalindromeNumber.main();
