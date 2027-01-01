class SmallestNumberInArray {
  public static main(): void {
    let arr: number[] = [5, 6, 4, 3, 2, 7, 1];
    this.smallestNumberInArray(arr);
  }
  public static smallestNumberInArray(arr: number[]) {
    let smallestNumber = arr[0];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < smallestNumber) {
        smallestNumber = arr[i];
      }
    }
    console.log("smallest number in array : ", smallestNumber);
  }
}

SmallestNumberInArray.main();
