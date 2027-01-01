class SmallestAndLargestNumber {
  public static main(): void {
    let arr: number[] = [5, 6, 4, 3, 2, 7, 1];
    this.smallestAndLargestNumber(arr);
  }
  public static smallestAndLargestNumber(arr: number[]) {
    let largest: number = arr[0];
    let smallest: number = arr[0];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > largest) {
        largest = arr[i];
      } else if (arr[i] < smallest) {
        smallest = arr[i];
      }
    }
    console.log("Largest number in array : ", largest);
    console.log("Smallest number in array : ", smallest);
  }
}

SmallestAndLargestNumber.main();
