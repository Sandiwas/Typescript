class EvenAndOddNum {
  public static main(): void {
    let arr: number[] = [5, 6, 4, 3, 2, 7, 1];
    this.evenAndOdd(arr);
  }

  public static evenAndOdd(arr: number[]) {
    let even: Array<number> = new Array<number>();
    let odd: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] % 2 == 0) {
        even.push(arr[i]);
      } else {
        odd.push(arr[i]);
      }
    }
    console.log("Even number are : ", even.join(" "));
    console.log("Odd number are : ", odd.join(" "));
  }
}

EvenAndOddNum.main();
