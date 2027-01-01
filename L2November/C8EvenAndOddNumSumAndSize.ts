class EvenAndNumberSumAndSize {
  public static main(): void {
    let arr: number[] = [5, 6, 4, 3, 2, 7, 1];
    this.evenAndOdd(arr);
  }
  public static evenAndOdd(arr: number[]) {
    let even: number[] = [];
    let odd: number[] = [];

    for (let i = 0; i < arr.length; i++) {
      if (arr[i] % 2 == 0) {
        even.push(arr[i]);
      } else {
        odd.push(arr[i]);
      }
    }

    let sumOfEven: number = 0;
    let sumOfOdd: number = 0;
    for (let ele of even) {
      sumOfEven += ele;
    }

    for (let ele of odd) {
      sumOfOdd += ele;
    }

    console.log("Even number are : ", even.join(" "));
    console.log("Size of even number : ", even.length);
    console.log("sum of even number : ", sumOfEven);

    console.log("Odd number are : ", odd.join(" "));
    console.log("Size of odd number : ", odd.length);
    console.log("sum of odd number : ", sumOfOdd);
  }
}
EvenAndNumberSumAndSize.main();