class EvenAndOddNum {
  public static main(): void {
    let arr: number[] = [5, 6, 4, 3, 2, 7, 1];
    this.PrintEvenAndOddNum(arr);
  }

  public static PrintEvenAndOddNum(arr: number[]) {
    let even: number[] = new Array<number>();
    let odd: number[] = [];
    for (let i = 1; i <= arr.length; i++) {
      if (arr[i] % 2 === 0) {
        even.push(arr[i]);
      } else {
        odd.push(arr[i]);
      }
    }
    console.log(`Even number are  : ${even}`);
    console.log(`Odd number are : ${odd}`);
  }
}

EvenAndOddNum.main();
